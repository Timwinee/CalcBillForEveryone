const billInput = document.querySelector(".bill-inp")
const regex = /^(0|[1-9]\d*)(\.\d+)?$/;

const billSpan = document.querySelector(".first-bill-span")

billInput.addEventListener("blur", () => {

    if (regex.test(billInput.value)) {
        billInput.classList.remove("valid-shake")
        billSpan.classList.add("hide")
    } else {
        billInput.classList.add("valid-shake")
        billSpan.classList.remove("hide")
        return;
    }
})

const ownPercent = document.querySelector(".own-percent")

const onlyNum = /^[1-9]\d*$/


// ownPercent.addEventListener("input", () => {
    //     totalBill = (+billInput.value) / (+ownPercent.value)
    //     onlyPercent = billInput.value / 100 * (+ownPercent.value)
    // })
    
    const form = document.querySelector(".form")
    const btnPercent = document.querySelectorAll(".choose-percent")
    
    
    let totalBill = 0
    let onlyPercent = 0
    
    ownPercent.addEventListener("blur", () => {
        if (ownPercent.value <= 100 && ownPercent.value >= 0 && onlyNum.test(ownPercent.value)) {
            ownPercent.classList.remove("valid-shake")
            onlyPercent = billInput.value / 100 * (+ownPercent.value)
            // totalBill = (+billInput.value) / 100 * (+ownPercent.value)
            totalBill = (+billInput.value) + onlyPercent
        } else {
            ownPercent.classList.add("valid-shake")
        }
    })

btnPercent.forEach((element, index) => {
    element.addEventListener("click", () => {
        btnPercent.forEach(element2 => {
            element2.classList.remove("active-btn-inpt")
        })
        element.classList.add("active-btn-inpt")
        
        onlyPercent = billInput.value / 100 * (+element.textContent.replace("%", ""))
        console.log(onlyPercent);
        
        // totalBill = (+billInput.value) / (+element.textContent.replace("%", ""))
        totalBill = (+billInput.value) + onlyPercent
        console.log(+billInput.value, +element.textContent.replace("%", ""))
    })
})



// setInterval(() => {
//     console.log(totalBill.toFixed(2))
// },1000)
const numPeopleInp = document.querySelector(".num-people-inp")
const numSpanPeople = document.querySelector(".num-span-people")

numPeopleInp.addEventListener("blur", () => {
    if (onlyNum.test(numPeopleInp.value) && numPeopleInp.value != 0) {
        numPeopleInp.classList.remove('valid-shake')
        numSpanPeople.classList.add("hide")
    } else {
        numPeopleInp.classList.add("valid-shake")
        numSpanPeople.classList.remove("hide")
        return;
    }
})
let fullBill = 0

form.addEventListener("submit", (e) => {

    if (billInput.classList.contains("valid-shake") || ownPercent.classList.contains("valid-shake")
        || numPeopleInp.classList.contains('valid-shake')) {
        e.preventDefault()
        return;
    } else {
        e.preventDefault()

    }



    fullBill = (+billInput.value) + (+onlyPercent.toFixed(2))
    const fullShot = fullBill / numPeopleInp.value
    console.log(fullBill);
    // billInput.value = ""
    // numPeopleInp.value = ""
    const perPerson = document.querySelector(".percent-guy")
    const perPersonPercent = document.querySelector(".per-percent-guy")

    const fullPercent = onlyPercent / numPeopleInp.value

    perPerson.textContent = fullShot.toFixed(2)
    perPersonPercent.textContent = fullPercent.toFixed(2)


    console.log(onlyPercent);
    

})



const reset = document.querySelector(".btn-margin")

reset.addEventListener("click", () => {
    billInput.value = ""
    numPeopleInp.value = ""

    btnPercent.forEach((element) => {
        element.classList.remove("active-btn-inpt")
    })

})