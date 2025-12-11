// validation.js
export function validate(inputID) {
  const input = document.getElementById(inputID);
  let regex;
  let value;

  switch (inputID) {
    case "productName":
      regex = /^[a-zA-Z][a-zA-Z0-9_ ]{3,25}$/;
      value = input.value.trim();
      break;
    case "productPrice":
      regex = /^[1-9][0-9]{1,6}$/;
      value = input.value;
      break;
    case "productImage":
      if (!input.files[0]) {
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
        return true;
      }
      regex = /\.(jpe?g|png|webp|svg)$/i;
      value = input.files[0].name;
      break;
    case "productCetagory":
      regex = /^(Women|Men|Children)$/;
      value = input.value.trim();
      break;
    case "productDescription":
      regex = /^.{4,50}$/m;
      value = input.value.trim();
      break;
    default:
      return true;
  }

  const isValid = regex.test(value);
  if (isValid) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
  }
  return isValid;
}

export function validateAll() {
  const checks = [
    validate("productName"),
    validate("productPrice"),
    validate("productCetagory"),
    validate("productDescription"),
    validate("productImage"),
  ];
  return checks.every((c) => c === true);
}

export function attachValidationEvents() {
  document.getElementById("productName").addEventListener("input", () => validate("productName"));
  document.getElementById("productPrice").addEventListener("input", () => validate("productPrice"));
  document.getElementById("productImage").addEventListener("change", () => validate("productImage"));
  document.getElementById("productCetagory").addEventListener("input", () => validate("productCetagory"));
  document.getElementById("productDescription").addEventListener("input", () => validate("productDescription"));
}
