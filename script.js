const uname = document.querySelector('#uname');
const pass = document.querySelector('#pass');
const btn = document.querySelector('#login-btn');
const btnContainer = document.querySelector('.btn-container');

btn.addEventListener('mouseover', () => {
    //
    if (uname.value.trim() === "" || pass.value.trim() === "") {
        
    
        const containerWidth = btnContainer.clientWidth;
        const containerHeight = btnContainer.clientHeight;
        
        const randomX = Math.floor(Math.random() * (containerWidth - btn.clientWidth));
        const randomY = Math.floor(Math.random() * (containerHeight - btn.clientHeight));

        btn.style.left = `${randomX}px`;
        btn.style.top = `${randomY}px`;
    }
});


function resetBtn() {
    if (uname.value.trim() !== "" && pass.value.trim() !== "") {
        btn.style.left = '0px';
        btn.style.top = '0px';
        btn.style.position = 'static'; 
    }
}

uname.addEventListener('input', resetBtn);
pass.addEventListener('input', resetBtn);