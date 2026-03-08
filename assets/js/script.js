function pintar(elemento, color = 'green') {
    elemento.style.backgroundColor = color;
}

const ele = document.getElementById("ele1");
if (ele) {
    pintar(ele);
    ele.addEventListener("click", (event) => pintar(event.currentTarget, "yellow"));
}




function black(elemento, color = "black") {
  elemento.style.backgroundColor = color;
}

["div1", "div2", "div3", "div4"].forEach((id) => {
  const cuad = document.getElementById(id);
  if (cuad) {
    cuad.addEventListener("click", (event) => black(event.currentTarget));
  }
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'a') {
        const div5 = document.getElementById('div5');
        if (div5) {
            div5.style.backgroundColor = 'pink';
        }
    } else if (event.key === 's') {
        const div5 = document.getElementById('div5');
        if (div5) {
            div5.style.backgroundColor = 'orange';
        }
    } else if (event.key === 'd') {
        const div5 = document.getElementById('div5');
        if (div5) {
            div5.style.backgroundColor = 'skyblue';
        }
    }    
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'q') {
        const div5 = document.getElementById('div6');
        if (div5) {
            div5.style.backgroundColor = 'purple';
        }
    } else if (event.key === 'w') {
        const div5 = document.getElementById('div6');
        if (div5) {
            div5.style.backgroundColor = 'grey';
        }
    } else if (event.key === 'e') {
        const div5 = document.getElementById('div6');
        if (div5) {
            div5.style.backgroundColor = 'brown';
        }
    }    
});

