from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import simpleSplit
import json
p=json.load(open('profile.json'))
c=Canvas('assets/asgari.pdf',pagesize=(595,842))
c.setTitle(p['name']+' | Selected CV')
y=785
def line(t,size=10,font='Helvetica',color='#192029'):
 global y
 c.setFillColor(color)
 c.setFont(font,size)
 for s in simpleSplit(t,font,size,495):
  c.drawString(50,y,s)
  y-=size+4
def heading(t):
 global y
 y-=12
 line(t.upper(),11,'Helvetica-Bold','#805d26')
 y-=3
line(p['name'],25,'Helvetica-Bold')
line(p['role'],14)
line(p['email']+'   /   github.com/mohamad679   /   linkedin.com/in/mohammad-asgarii')
for k in ['education','experience']:
 heading(k)
 for a,b,d in p[k]:line(a+'   '+b+'   |   '+d)
heading('Technical skills')
for a,b in p['skills'].items():line(a+'   /   '+b)
heading('Selected projects')
projects={q['id']:q for q in p['projects']}
for key in ['neurodecode-eeg','lupus-singlecell-foundation','parkinson-wearable-digital-biomarkers',
            'clinical-graphrag-pro','NeuroSight','self-healing-ragops-control-plane']:
 q=projects[key]
 c.linkURL(p['links']['GitHub']+'/'+q['id'],(50,y-2,350,y+11))
 line(q['title']+'   /   '+q['year'],10,'Helvetica-Bold')
 line(q['question'])
 y-=4
heading('Research and writing')
for a,b,*_ in p['research'][:2]:line(b+'   /   '+a)
print(y)
assert y>30
c.save()
