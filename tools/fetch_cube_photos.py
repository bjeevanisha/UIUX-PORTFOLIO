"""Downloads 54 DISTINCT real UI/UX photos for the hero cube into assets/cube/photo-01.jpg ... photo-54.jpg
(separate from Selected Works). Free Pexels API key: https://www.pexels.com/api/   Usage: PEXELS_KEY=xxx python3 tools/fetch_cube_photos.py"""
import os,json,urllib.request,urllib.parse
K=os.environ['PEXELS_KEY'];OUT=os.path.join(os.path.dirname(__file__),'..','assets','cube')
Q=['UI UX designer workstation monitor','Figma interface design screen','website design on laptop','mobile app design smartphone mockup','designer wireframing sketch notebook','dashboard design laptop','design system typography','color palette swatches designer','UX brainstorming sticky notes','user research interview','product design studio','prototype app screen hands phone','designer desk creative workspace','web design responsive devices','graphic tablet designer drawing','whiteboard user flow','creative digital studio team','app interface smartphone close up']
seen=set();n=0
def get(u,h=None):
    return urllib.request.urlopen(urllib.request.Request(u,headers=h or {'User-Agent':'Mozilla/5.0'})).read()
for q in Q:
    d=json.loads(get('https://api.pexels.com/v1/search?'+urllib.parse.urlencode({'query':q,'per_page':15,'orientation':'square'}),{'Authorization':K,'User-Agent':'Mozilla/5.0'}))
    k=0
    for p in d['photos']:
        if p['id'] in seen or k==3 or n==54:continue
        seen.add(p['id']);n+=1;k+=1
        open(os.path.join(OUT,f'photo-{n:02d}.jpg'),'wb').write(get(p['src']['original']+'?auto=compress&cs=tinysrgb&fit=crop&w=600&h=600'))
        print(n,q,p['photographer'])
print('done',n)
