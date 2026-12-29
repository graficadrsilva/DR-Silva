    (function(){
        const t=document.getElementById('category-tabs');
        t.addEventListener('wheel',e=>{
            if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
            const max=t.scrollWidth-t.clientWidth;
            const d=e.deltaY*(e.deltaMode===1?32:1);
            // nas pontas, a página volta a rolar normalmente
            if(max<=0||(d<0&&t.scrollLeft<=0)||(d>0&&t.scrollLeft>=max-1))return;
            e.preventDefault();
            t.scrollLeft+=d;
        },{passive:false});
    })();
