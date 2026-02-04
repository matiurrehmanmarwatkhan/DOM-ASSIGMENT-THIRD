let image1 = document.querySelector("#img1");
    let srcValue = image1.getAttribute("src");
    console.log("Task 1 Image src:", srcValue);


    let image2 = document.querySelector("#img2");
    let changeBtn = document.querySelector("#changeImageBtn");

    changeBtn.addEventListener("click", function () {
      image2.setAttribute("src", "images/download.jpg");
    });


    let inputField = document.querySelector("#nameInput");
    inputField.setAttribute("placeholder", "Enter your name");


    let disabledInput = document.querySelector("#disabledInput");
    let enableBtn = document.querySelector("#enableBtn");

    enableBtn.addEventListener("click", function () {
      disabledInput.removeAttribute("disabled");
    });


    let paragraph = document.querySelector("#para1");

    let hasClass = paragraph.hasAttribute("class");
    console.log("Task 5 Paragraph has class attribute?", hasClass);


    let link = document.querySelector("#myLink");
    let changeLinkBtn = document.querySelector("#changeLinkBtn");

    changeLinkBtn.addEventListener("click", function () {
      link.setAttribute("href", "https://www.youtube.com");
      link.innerText = "Go to YouTube";
    });