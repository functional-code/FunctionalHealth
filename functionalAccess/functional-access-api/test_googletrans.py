import asyncio
from googletrans import Translator

async def test():
    translator = Translator()
    result = await translator.translate("Hello", dest="es")
    print("GoogleTrans result:", result.text)

asyncio.run(test())
