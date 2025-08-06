const btnE1 = document.getElementById("btn");
const birthdayE1 = document.getElementById("birthday");
const resultE1 = document.getElementById("result");


function calculateAge() {
    const birthdayValue = birthdayE1.value;
    if (birthdayValue === "") {
        resultE1.innerText = "Por favor, insira sua data de nascimento.";

    } else {
        const age = getAge(birthdayValue);
        resultE1.innerText = `Você tem ${age} anos.`;
    }

}
function getAge(birthday) {
    const birthdayDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthdayDate.getFullYear();
    const monthDiff = today.getMonth() - birthdayDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthdayDate.getDate())) {
        age--;
    }

    return age;
}

btnE1.addEventListener("click", calculateAge);
