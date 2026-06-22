import os
import json
import asyncio
from deep_translator import GoogleTranslator
import edge_tts

ENGLISH_QUESTIONS = [
    "Welcome to your Redrob pre-screening! To start, could you please introduce yourself and outline your core career objectives?",
    "Excellent. Could you describe your technical background and highlight the most complex software system you have built?",
    "Great. In a fast-paced team, you suddenly notice a critical database bug in production just before a major client demo. What is your immediate action?",
    "Awesome. How do you usually handle disagreement with a senior developer on a design decision? Can you give me a brief example?",
    "Perfect. Suppose our API experiences a 10x spike in traffic within 5 minutes, causing severe latency. How would you diagnose and scale the system?",
    "Good. How do you balance the trade-offs between writing clean, highly maintainable code and meeting tight business delivery deadlines?",
    "Understood. If a security leak exposes sensitive user credentials in our repository, what is your step-by-step incident response?",
    "Great. With the rapid evolution of AI models and web technologies, how do you continuously learn and adapt your engineering skillset?",
    "Excellent. Can you describe a past experience collaborating with product managers and QA engineers to resolve a bottleneck?",
    "Finally, why are you interested in joining Redrob's AI Operating System team, and how do you see AI transforming recruitment in the next five years?"
]

LANGUAGES = {
    'en-IN': {
        'code': 'en',
        'voices': {
            'male': 'en-IN-PrabhatNeural',
            'female': 'en-IN-NeerjaNeural'
        }
    },
    'hi-IN': {
        'code': 'hi',
        'voices': {
            'male': 'hi-IN-MadhurNeural',
            'female': 'hi-IN-SwaraNeural'
        }
    },
    'ta-IN': {
        'code': 'ta',
        'voices': {
            'male': 'ta-IN-ValluvarNeural',
            'female': 'ta-IN-PallaviNeural'
        }
    },
    'te-IN': {
        'code': 'te',
        'voices': {
            'male': 'te-IN-MohanNeural',
            'female': 'te-IN-ShrutiNeural'
        }
    },
    'kn-IN': {
        'code': 'kn',
        'voices': {
            'male': 'kn-IN-GaganNeural',
            'female': 'kn-IN-SapnaNeural'
        }
    },
    'mr-IN': {
        'code': 'mr',
        'voices': {
            'male': 'mr-IN-ManoharNeural',
            'female': 'mr-IN-AarohiNeural'
        }
    },
    'bn-IN': {
        'code': 'bn',
        'voices': {
            'male': 'bn-IN-BashkarNeural',
            'female': 'bn-IN-TanishaaNeural'
        }
    },
    'gu-IN': {
        'code': 'gu',
        'voices': {
            'male': 'gu-IN-NiranjanNeural',
            'female': 'gu-IN-DhwaniNeural'
        }
    },
    'ml-IN': {
        'code': 'ml',
        'voices': {
            'male': 'ml-IN-MidhunNeural',
            'female': 'ml-IN-SobhanaNeural'
        }
    },
    'ur-IN': {
        'code': 'ur',
        'voices': {
            'male': 'ur-IN-SalmanNeural',
            'female': 'ur-IN-GulNeural'
        }
    }
}

async def synthesize_one(sem, text, voice, file_path, file_name):
    async with sem:
        print(f"Generating {file_name} with voice {voice}...")
        communicate = edge_tts.Communicate(text, voice)
        try:
            await communicate.save(file_path)
            print(f"Saved {file_name}")
        except Exception as e:
            print(f"TTS Error for {file_name}: {e}")

async def generate():
    output_dir = r"c:\Users\nulur\OneDrive\Desktop\[IDEATHON] Track 1 Submission Template\redrob-vani\public\audio"
    os.makedirs(output_dir, exist_ok=True)
    
    questions_data = {}
    
    # English questions are the base
    questions_data['en-IN'] = ENGLISH_QUESTIONS
    
    for lang_key, info in LANGUAGES.items():
        if lang_key == 'en-IN':
            continue
        
        target_lang = info['code']
        print(f"Translating questions into: {lang_key} ({target_lang})...")
        translator = GoogleTranslator(source='en', target=target_lang)
        
        translated_qs = []
        for q in ENGLISH_QUESTIONS:
            try:
                translated = translator.translate(q)
                translated_qs.append(translated)
            except Exception as e:
                print(f"Translation error: {e}. Using fallback.")
                translated_qs.append(q)
                
        questions_data[lang_key] = translated_qs
        print(f"Translation completed for {lang_key}.")

    # Save translation data to JSON file inside React project
    json_path = r"c:\Users\nulur\OneDrive\Desktop\[IDEATHON] Track 1 Submission Template\redrob-vani\src\components\questions.json"
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(questions_data, f, ensure_ascii=False, indent=2)
    print(f"Saved translations to questions.json")

    # Generate MP3 files using edge-tts with semaphore to limit concurrency
    sem = asyncio.Semaphore(10)
    tasks = []
    
    for lang_key, qs in questions_data.items():
        voices = LANGUAGES[lang_key]['voices']
        for idx, text in enumerate(qs):
            for gender, voice in voices.items():
                file_name = f"{lang_key}_{gender}_q{idx}.mp3"
                file_path = os.path.join(output_dir, file_name)
                
                # Check if file already exists to avoid redundant regeneration
                if os.path.exists(file_path) and os.path.getsize(file_path) > 0:
                    continue
                
                tasks.append(synthesize_one(sem, text, voice, file_path, file_name))
                
    if tasks:
        print(f"Starting synthesis of {len(tasks)} audio files...")
        await asyncio.gather(*tasks)
    print("All audio files generated successfully!")

if __name__ == "__main__":
    asyncio.run(generate())
