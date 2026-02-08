const btn=document.getElementById('annoyBtn');

const messages=[
    "You can't catch me! 😜",
    "Try again! 😆",
    "Almost there! 😎",
    "Not quite! 😅",
    "never giveup 😘",
    "so close! 😁",
    "Keep trying! 😄",
    "Don't give up! 😤",
    "You can do it! 😎",
]

btn.addEventListener('mouseover',()=>{

    // random position
    const x=Math.random()*(window.innerWidth-btn.offsetWidth);
    const y=Math.random()*(window.innerHeight-btn.offsetHeight);

    btn.style.left=x+'px';
    btn.style.top=y+'px';

    // random message
    const random_msg=messages[Math.floor(Math.random()*messages.length)];
    btn.innerText=random_msg;

})