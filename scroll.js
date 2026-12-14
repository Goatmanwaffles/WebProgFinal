const scrollBox = document.getElementById("historyScroll")
let scrollTimer = null

scrollBox.addEventListener("click", () => {
    if (scrollTimer !== null){
        clearInterval(scrollTimer);
        scrollTimer=null;
    } else {
        scrollTimer = setInterval(() => {
            scrollBox.scrollTop += 1;

            if (scrollBox.scrollTop + scrollBox.clientHeight >= scrollBox.scrollHeight) {
                clearInterval(scrollTimer);
                scrollTimer = null;
            }
        }, 30);
    }
})