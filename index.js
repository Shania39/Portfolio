document.getElementById("viewWorkBtn").addEventListener("click",() => {
    document.getElementById("portfolio").scrollIntoView({
        behavior: "smooth"
    });
});
document.getElementById("downLoadCV").addEventListener("click",() => {
    document.getElementById("portfolio").scrollIntoDownloadCV({
        behavior: "smooth"
    });
});

document.getElementById("hireMeBtn").addEventListener("click",() => {
    document.getElementById("portfolio").scrollIntohiremeBtn({
        behavior: "smooth"
    });
});




