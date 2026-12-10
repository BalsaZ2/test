let currentPage = 1;
let totalPages = 15;
let comicImg = document.getElementById("comicImg");

function backPage() {
    if(currentPage > 1) {
        currentPage -= 1;
        updatePage();
    }
}

function nextPage() {
    if(currentPage < totalPages) {
        currentPage += 1;
        updatePage();
    }

}

function updatePage() {
    comicImg.src = "images/0" + String(currentPage) + ".png";

    if(currentPage == 9) {
        let video = document.getElementById("comicVideo")
        video.currentTime = 0;
        comicImg.hidden = true;
        video.hidden = false;
        video.play();
        
    }
    else {
        let video = document.getElementById("comicVideo")
        video.hidden = true;
        comicImg.hidden = false;
        video.pause()
    }
    if(currentPage == totalPages)
        document.getElementById("nextButton").hidden = true;
    else
        document.getElementById("nextButton").hidden = false;
    if(currentPage == 1)
        document.getElementById("backButton").hidden = true;
    else
        document.getElementById("backButton").hidden = false;
}