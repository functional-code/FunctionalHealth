import sys
try:
    from deep_translator import GoogleTranslator
    translator = GoogleTranslator(source='auto', target='es')
    res = translator.translate('Hello')
    print("Deep Translator result:", res)
except Exception as e:
    print("Deep Translator Error:", e)

try:
    import requests
    resp = requests.post('http://localhost:8000/api/translate', json={"text": "Hello", "target_lang": "es"})
    print("API Endpoint Result:", resp.json())
except Exception as e:
    print("API Endpoint Error:", e)
