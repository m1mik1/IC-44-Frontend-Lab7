// Завдання 2. Зберігати вміст обох полів після кожного введення.
const formData = { email: "", message: "" };
const storageKey = "feedback-form-state";
const form = document.querySelector(".feedback-form");
const notice = form.querySelector("output");

function restoreDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    for (const key of Object.keys(formData)) {
      if (typeof saved?.[key] === "string") {
        formData[key] = saved[key].trim();
        form.elements[key].value = formData[key];
      }
    }
    if (formData.email || formData.message) notice.textContent = "Чернетку відновлено";
  } catch {
    notice.textContent = "Не вдалося прочитати чернетку";
  }
}

function readFields() {
  formData.email = form.elements.email.value.trim();
  formData.message = form.elements.message.value.trim();
}

restoreDraft();
form.addEventListener("input", (event) => {
  if (!Object.hasOwn(formData, event.target.name)) return;
  readFields();
  try {
    localStorage.setItem(storageKey, JSON.stringify(formData));
    notice.textContent = "Чернетку збережено";
  } catch {
    notice.textContent = "Сховище недоступне";
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  readFields();
  if (!formData.email || !formData.message) {
    alert("Fill please all fields");
    return;
  }
  console.log({ ...formData });
  form.reset();
  formData.email = "";
  formData.message = "";
  try {
    localStorage.removeItem(storageKey);
    notice.textContent = "Відгук виведено в консоль";
  } catch {
    notice.textContent = "Поля очищено. Сховище недоступне";
  }
});
