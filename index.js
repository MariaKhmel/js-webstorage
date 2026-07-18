const refs = {
    form: document.querySelector('.feedback-form'),
    email: document.querySelector('#email'),
    message:document.querySelector("#message"),
}

const LS_KEY = "feedback-form-state";

const emailInput = refs.form.email;
const messageInput = refs.form.message;

refs.form.addEventListener('submit', onFormSubmit);
refs.form.addEventListener('input', onFormInput)
function onFormSubmit(e) {
    e.preventDefault();
    refs.form.reset();
    localStorage.removeItem(LS_KEY);
}


function onFormInput(e) {
    const form = e.currentTarget;

const formData = {};
    formData.email = form.email.value;
    formData.message = form.message.value;
    updateLS(formData);
}

function updateLS(formData) {
    const stringifiedFormData = JSON.stringify(formData);
    localStorage.setItem(LS_KEY, stringifiedFormData);
}

populateInputText()

function populateInputText() {
    const savedInput = localStorage.getItem(LS_KEY);
    if (savedInput) {
        const parsedData = JSON.parse(savedInput);
        emailInput.value = parsedData.email;
        messageInput.value = parsedData.message;
    }
}