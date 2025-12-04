document.getElementById("divideBtn").addEventListener("click", function () {
    console.log("divide"); 

    let foo = Number(document.querySelectorAll("input")[0].value);
    let bar = Number(document.querySelectorAll("input")[0].value);

    let result = foo / bar;

    if (isNaN(result)) {
        alert("You cant divide us!");
    } else {
        console.log("Result:", result);
    }
});
