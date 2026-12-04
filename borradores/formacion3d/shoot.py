import asyncio, sys
from playwright.async_api import async_playwright
OPTS = sys.argv[1:] or ['inicio','volantes','arquero','general','fila','diagonal','escalones','unoauno']
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width':1920,'height':1080})
        pg.on('console', lambda m: m.type=='error' and print('ERR', m.text)); pg.on('pageerror', lambda e: print('PERR', e))
        for o in OPTS:
            await pg.goto(f'http://localhost:8770/lineup.html?opt={o}'); await pg.wait_for_function('window.READY', timeout=240000); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'/home/claude/draft3d/op_{o}.png'); print('ok', o, flush=True)
        await b.close()
asyncio.run(main())
