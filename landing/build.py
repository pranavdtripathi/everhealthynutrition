#!/usr/bin/env python3
"""Build the WordPress-ready consultation landing pages.

Input:  landing/src/<page>.tpl.html  (designer HTML, images replaced by %%IMG:<file>%% tokens)
Output: landing/dist/<slug>.html     (dropped into the theme as landing/<slug>.html)

What changes from the designer file:
  * images point at the WordPress Media Library copies
  * <title>/<meta description> are dropped (WordPress prints them from the page)
  * every form posts to the Convexa CRM through window.Convexa.submit(), which
    also fires the Meta Pixel + Conversions API Lead (deduped) and the Google
    conversion, so the page's own fbq/gtag calls are removed
  * email is required (Convexa's education pack requires it) and the consent
    sentence is shown and sent with the lead
  * WhatsApp button uses the academy number and counts as a Contact event
  * the global open()/close() helpers are renamed: as top-level functions they
    replaced window.open, which broke the WhatsApp button
"""
import os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
UP = "https://everhealthynutrition.com/wp-content/uploads/2026/12/"

MEDIA = {
    "eh-lp-0853b5fd62.png": "EH-LP-Logo-light.png",
    "eh-lp-eacde36e44.png": "EH-LP-Logo-dark.png",
    "eh-lp-04ff2fb71c.jpg": "EH-LP-Blood-collection-tubes.jpg",
    "eh-lp-0962bc9b4a.jpg": "EH-LP-Woman-studying-on-laptop.jpg",
    "eh-lp-14ccc8ce7d.jpg": "EH-LP-Sample-certificate-ACSBFN.jpg",
    "eh-lp-1876dba391.jpg": "EH-LP-Bowls-of-colourful-salad.jpg",
    "eh-lp-26868ffbd7.jpg": "EH-LP-Hand-writing-in-notebook.jpg",
    "eh-lp-40069482df.jpg": "EH-LP-Sample-certificate-Foundations.jpg",
    "eh-lp-60c5838138.jpg": "EH-LP-Hero-learners-in-class.jpg",
    "eh-lp-7713f8e6e8.jpg": "EH-LP-Hero-nutritionist-with-broccoli.jpg",
    "eh-lp-81c523034f.jpg": "EH-LP-Advisor-with-client.jpg",
    "eh-lp-8938ebdf38.jpg": "EH-LP-Pregnant-woman-with-apple.jpg",
    "eh-lp-a16b1cf5c2.jpg": "EH-LP-Plate-of-eggs-and-vegetables.jpg",
    "eh-lp-a956e6d3ee.jpg": "EH-LP-Background-1.jpg",
    "eh-lp-ae50ebe4de.jpg": "EH-LP-Smiling-woman-with-fruit.jpg",
    "eh-lp-bc0015469a.jpg": "EH-LP-Background-2.jpg",
    "eh-lp-c02857b355.jpg": "EH-LP-Anatomical-heart-model.jpg",
    "eh-lp-c05ecb86da.jpg": "EH-LP-Background-3.jpg",
    "eh-lp-cd47ae42b2.jpg": "EH-LP-Woman-working-on-laptop.jpg",
    "eh-lp-f108e72953.jpg": "EH-LP-Background-4.jpg",
    "eh-lp-f5ca9eface.jpg": "EH-LP-Background-5.jpg",
    "eh-lp-ff04865b63.jpg": "EH-LP-Background-6.jpg",
}

PAGES = {
    # slug: (template, short key used in form names, Convexa program for the page)
    "consultation-acsbfn": ("acsbfn", "acsbfn", "Advanced Certificate in Systems Biology & Functional Nutrition"),
    "consultation-foundations": ("foundations", "foundations", "Functional Nutrition Foundations"),
}

CONSENT = "By submitting, I agree to be contacted by EverHealthy about this enquiry by phone, WhatsApp and email."
WA = "919346545146"


def sub1(s, old, new):
    n = s.count(old)
    if n != 1:
        sys.exit(f"expected 1 match, found {n}: {old[:80]!r}")
    return s.replace(old, new)


def build(slug, tpl, key, program):
    s = open(os.path.join(HERE, "src", tpl + ".tpl.html"), encoding="utf-8").read()

    s = re.sub(r"%%IMG:([^%]+)%%", lambda m: UP + MEDIA[m.group(1)], s)
    assert "%%IMG" not in s

    # ---- copy fix: the ACSBFN page's 6-month "smaller start" card carried the flagship's title
    s = s.replace('<span class="sp">Smaller start · 6 months</span><h3>Advanced Certificate in Systems Biology &amp; Functional Nutrition</h3>',
                  '<span class="sp">Smaller start · 6 months</span><h3>Functional Nutrition Foundations</h3>')

    # ---- head: WordPress prints title + description
    s = re.sub(r"<title>.*?</title>\n", "", s, count=1)
    s = re.sub(r'<meta name="description"[^>]*>\n', "", s, count=1)

    # ---- exit-intent form: email is required by the CRM, consent shown
    s = sub1(s,
        '<input name="phone" type="tel" inputmode="numeric" placeholder="WhatsApp number" autocomplete="tel"><button class="btn" type="submit">Send me the details</button><p class="err"></p></form>',
        '<input name="phone" type="tel" inputmode="numeric" placeholder="WhatsApp number" autocomplete="tel"><input name="email" type="email" placeholder="Email" autocomplete="email"><button class="btn" type="submit">Send me the details</button><p class="xcons">' + CONSENT + '</p><p class="err"></p></form>')
    s = sub1(s, ".xform .err{", ".xform .xcons{margin:0;font-size:11.5px;line-height:1.45;color:var(--mut)}.xform .err{")

    # ---- main form
    s = sub1(s, "<!-- TODO: set ENDPOINT in the script to your CRM / webhook -->\n", "")
    s = sub1(s, '<label for="em">Email (optional)</label>', '<label for="em">Email</label>')
    s = sub1(s, "<p class=\"fine\">Free. We'll only contact you about your enquiry.</p>",
             '<p class="fine">Free. <span id="cons">' + CONSENT + '</span></p>')
    s = sub1(s, '<button class="btn" type="submit">Book my free call</button>',
             '<button class="btn" type="submit" id="sbm">Book my free call</button>')

    # ---- script
    s = sub1(s, "var WA_NUMBER=''; // TODO: EverHealthy WhatsApp number with country code, e.g. '9198xxxxxxxx'. Empty = opens the booking form.",
             "var WA_NUMBER='" + WA + "';")
    s = sub1(s, "wa.addEventListener('click',function(){if(WA_NUMBER){open(",
             "wa.addEventListener('click',function(){if(WA_NUMBER){if(window.Convexa&&Convexa.contact)Convexa.contact('whatsapp');window.open(")

    # exit form -> Convexa
    old_exit = s[s.index("// exit form"):s.index("// mark booked after the main form succeeds")]
    new_exit = """// exit form -> Convexa CRM
document.querySelectorAll('.xform').forEach(function(fm){fm.addEventListener('submit',function(e){e.preventDefault();var er=fm.querySelector('.err'),ph=fm.phone.value.replace(/\\D/g,'').slice(-10),em=fm.email.value.trim(),bt=fm.querySelector('button');
 if(fm.name.value.trim().length<2){er.textContent='Please enter your name.';return}if(!/^[6-9]\\d{9}$/.test(ph)){er.textContent='Please enter a valid 10-digit mobile number.';return}
 if(!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]{2,}$/.test(em)){er.textContent='Please enter a valid email address.';return}
 er.textContent='';bt.disabled=true;
 var ok=function(){fm.hidden=true;fm.nextElementSibling.hidden=false;ss.set('eh_booked',1)};
 window.EHLP.send({name:fm.name.value.trim(),whatsapp:ph,email:em,program:window.EHLP.program,goal:'Asked for the curriculum, schedule and fee plan on WhatsApp ('+fm.dataset.src+' popup).'},'lp-%KEY%-'+fm.dataset.src,fm.querySelector('.xcons').textContent)
  .then(ok,function(m){bt.disabled=false;er.textContent=m})})});
""".replace("%KEY%", key)
    s = s.replace(old_exit, new_exit)

    # popup open/close no longer shadow window.open / window.close
    s = sub1(s, "function open(){pop.classList.add('open');document.body.style.overflow='hidden'}\nfunction close(){pop.classList.remove('open');document.body.style.overflow=''}",
             "function openPop(){pop.classList.add('open');document.body.style.overflow='hidden'}\nfunction closePop(){pop.classList.remove('open');document.body.style.overflow=''}")
    s = sub1(s, "b.addEventListener('click',open)})", "b.addEventListener('click',openPop)})")
    s = sub1(s, "document.getElementById('px').onclick=close;", "document.getElementById('px').onclick=closePop;")
    s = sub1(s, "if(e.target===pop)close()})", "if(e.target===pop)closePop()})")
    s = sub1(s, "if(e.key==='Escape')close()})", "if(e.key==='Escape')closePop()})")

    # main form submit -> Convexa
    a = s.index("f.addEventListener('submit',function(e){")
    b = s.index("});", s.index("fetch(ENDPOINT", a)) + 3
    s = s[:a] + """f.addEventListener('submit',function(e){
  e.preventDefault();var er=document.getElementById('e2'),ph=f.phone.value.replace(/\\D/g,'').slice(-10),em=f.email.value.trim(),bt=document.getElementById('sbm');
  if(f.name.value.trim().length<2){er.textContent='Please enter your name.';return}
  if(!/^[6-9]\\d{9}$/.test(ph)){er.textContent='Please enter a valid 10-digit mobile number.';return}
  if(!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]{2,}$/.test(em)){er.textContent='Please enter a valid email address.';return}
  er.textContent='';bt.disabled=true;bt.textContent='Sending…';
  var it=(f.interest.value||'Not sure'),prog=window.EHLP.programs[it]||'Free Program Guidance Call';
  var goal='Interested in: '+it+'. Best time to call: '+(f.slot.value||'Any')+'.';
  window.EHLP.send({name:f.name.value.trim(),whatsapp:ph,email:em,program:prog,occupation:f.background.value,goal:goal},'lp-%KEY%-call',document.getElementById('cons').textContent)
   .then(function(){document.getElementById('fwrap').style.display='none';document.getElementById('ok').style.display='block'},
         function(m){bt.disabled=false;bt.textContent='Book my free call';er.textContent=m});
});""".replace("%KEY%", key) + s[b:]

    # shared sender, defined before everything else in the script
    sender = """<script>
/* Leads go to the Convexa CRM (Convexa -> Leads in wp-admin). Convexa.submit adds
   UTMs, fbclid/gclid, fbp/fbc and fires the Meta Lead (deduped with CAPI) and the
   Google conversion, so this page fires no pixel events of its own. */
window.EHLP={program:%PROG%,
 programs:{'Foundations (6 months)':'Functional Nutrition Foundations','Applied (6 months)':'Certificate in Applied Functional & Systems Nutrition','Systems Biology (1 year)':'Advanced Certificate in Systems Biology & Functional Nutrition'},
 send:function(fields,form,consent){
  fields.cvx_consent_text=consent;
  if(!(window.Convexa&&Convexa.submit)){
   var t='Hi, I would like a free guidance call. Name: '+fields.name+'. Program: '+fields.program+'.';
   window.open('https://wa.me/%WA%?text='+encodeURIComponent(t),'_blank','noopener');return Promise.resolve();
  }
  return Convexa.submit(fields,{form:form,consent:true}).then(function(r){
   if(r&&r.ok)return;var m=(r&&r.body&&r.body.msg)||'Sorry, that did not go through. Please try again, or WhatsApp us on +91 93465 45146.';throw m;
  });
 }};
""".replace("%PROG%", repr(program).replace('"', '\\"')).replace("%WA%", WA)
    s = sub1(s, "<script>\n\n// nav solid", sender + "\n// nav solid")

    # UTM hidden inputs: Convexa reads and keeps UTMs itself; the page's copies are harmless but unused
    assert "ENDPOINT" not in s, "leftover ENDPOINT"
    assert "fbq(" not in s and "gtag(" not in s, "leftover pixel call"

    # ---- split: shared CSS/JS (served as theme files) + per-page markup
    head = s[s.index("<head>") + 6:s.index("</head>")]
    body = s[s.index("<body>") + 6:s.index("</body>")]
    css = re.search(r"<style>\n?(.*?)</style>", head, re.S).group(1)
    js = re.search(r"<script>\n?(.*?)</script>", body, re.S).group(1)
    js = sub1(js, "program:" + repr(program) + ",", "program:window.EHLP_CFG.program,")
    js = js.replace("'lp-" + key + "-", "'lp-'+window.EHLP_CFG.key+'-")
    head = re.sub(r'<meta charset="utf-8">\n|<meta name="viewport"[^>]*>\n', "", head)
    head = re.sub(r"<style>.*?</style>\n?", "", head, flags=re.S)
    body = re.sub(r"<script>.*?</script>\n?", "", body, flags=re.S)
    cfg = "<script>window.EHLP_CFG={key:%r,program:%r};</script>" % (key, program)
    out = head.strip() + "\n" + cfg + "\n<!--EH:BODY-->\n" + body.strip() + "\n"
    os.makedirs(os.path.join(HERE, "dist"), exist_ok=True)
    open(os.path.join(HERE, "dist", slug + ".html"), "w", encoding="utf-8").write(out)
    print(slug, len(out), "bytes")
    return css, js


shared = {}
for slug, (tpl, key, prog) in PAGES.items():
    css, js = build(slug, tpl, key, prog)
    # CSS: the pages differ only in where one .certimg rule sits, which nothing else overrides,
    # so the first page's stylesheet serves both.
    for name, val in (("css", css), ("js", js)):
        shared.setdefault(name, val)
        if name == "js" and val != shared[name]:
            sys.exit("pages produced different landing.js")
open(os.path.join(HERE, "dist", "landing.css"), "w", encoding="utf-8").write(shared["css"])
open(os.path.join(HERE, "dist", "landing.js"), "w", encoding="utf-8").write(shared["js"])
print("landing.css", len(shared["css"]), "landing.js", len(shared["js"]))
