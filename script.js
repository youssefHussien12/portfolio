 // Typing animation for hero terminal
  const out = document.getElementById('termOut');
  const json = `{
  <span class="k">"name"</span>: <span class="s">"Youssef Hussien"</span>,
  <span class="k">"role"</span>: <span class="s">"Backend / Full-Stack Developer"</span>,
  <span class="k">"stack"</span>: [<span class="s">"Node.js"</span>, <span class="s">"Express"</span>, <span class="s">"MongoDB"</span>, <span class="s">"React"</span>],
  <span class="k">"location"</span>: <span class="s">"Maadi, Cairo"</span>,
  <span class="k">"status"</span>: <span class="s">"200 OK — available"</span>
}`;

  function typeJSON(target, html, speed){
    const div = document.createElement('div');
    div.innerHTML = html;
    let buffer = "";
    let openTag = null;

    function flatten(node){
      let parts = [];
      node.childNodes.forEach(n=>{
        if(n.nodeType === 3){
          for(const ch of n.textContent) parts.push({ch, tag:null});
        } else {
          const tag = n.tagName.toLowerCase();
          const cls = n.className;
          for(const ch of n.textContent) parts.push({ch, tag, cls});
        }
      });
      return parts;
    }
    const chars = flatten(div);
    let i = 0;

    function render(){
      target.innerHTML = buffer + '<span class="caret"></span>';
    }

    function step(){
      if(i >= chars.length){ render(); return; }
      const c = chars[i];
      if(c.tag && openTag !== c.cls){
        if(openTag) buffer += '</span>';
        buffer += `<span class="${c.cls}">`;
        openTag = c.cls;
      } else if(!c.tag && openTag){
        buffer += '</span>';
        openTag = null;
      }
      buffer += (c.ch === '\n' ? '<br>' : c.ch === ' ' ? '&nbsp;' : c.ch);
      i++;
      render();
      setTimeout(step, speed);
    }
    step();
  }

  window.addEventListener('load', ()=>{
    setTimeout(()=> typeJSON(out, json, 14), 500);
  });

  // Scroll reveal
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:0.15});
  document.querySelectorAll('.reveal').forEach(el=> io.observe(el));