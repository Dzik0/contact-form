import ButtonElement from "./FormComponents/InputComponents/ButtonElement";
import FieldSetElement from "./FormComponents/FieldsetComponents/FieldSetElement";
import InputRadioElement from "./FormComponents/InputComponents/InputRadioElement";
import InputTextElement from "./FormComponents/InputComponents/InputTextElement";
import LegendComponent from "./FormComponents/FieldsetComponents/LegendComponent";
import TextAreaElement from "./FormComponents/InputComponents/TextAreaElement";
import InputTextContainer from "./FormComponents/Containers/InputTextContainer";
import RadioElementContainer from "./FormComponents/Containers/RadioElementContainer";
import FormContainer from "./FormComponents/Containers/FormContainer";
import InputCheckboxElement from "./FormComponents/InputComponents/InputCheckboxElement";
import { useState } from "react";

type ErrorState = {
firstname?: boolean;
lastname?: boolean;
email?: boolean;
terms?: boolean;
};

export default function ContactForm() {
const [error, setError] = useState<ErrorState>({});

function handleData(formData: FormData) {
const data = Object.fromEntries(formData);
const terms = formData.get("terms");
console.log(terms);

    const newErrors: { [key: string]: boolean } = {};

    /*     if (!data.firstname || data.firstname === "") {
      newErrors.firstname = true;
    }
    if (!data.lastname || data.lastname === "") {
      newErrors.lastname = true;
    }
    if (!data.email || data.email === "") {
      newErrors.email = true;
    } */

    if (terms === null) {
      newErrors.terms = true;
    }

    const hasErrors = Object.keys(newErrors).length > 0;

    if (hasErrors) {
      setError(newErrors);
      return;
    }

    setError({});

    console.log("Data is legit:", data);

}

console.log(error);

return (
<div className="flex flex-col gap-8 rounded-md bg-white p-5">
<h1 className="text-2xl font-semibold">Contact Us</h1>
<FormContainer handleData={handleData}>
<InputTextContainer>
<InputTextElement
            name="firstname"
            type="text"
            error={error.firstname}
          >
First name
</InputTextElement>
<InputTextElement name="lastname" type="text" error={error.lastname}>
Last name
</InputTextElement>
</InputTextContainer>
<InputTextElement name="email" type="email" error={error.email}>
Email address
</InputTextElement>
<FieldSetElement>
<LegendComponent>Query Type</LegendComponent>
<RadioElementContainer>
<InputRadioElement name="query" id="general">
General Enquiry
</InputRadioElement>
<InputRadioElement name="query" id="support">
Support Request
</InputRadioElement>
</RadioElementContainer>
</FieldSetElement>

        <TextAreaElement name="msg">Message</TextAreaElement>

        <InputCheckboxElement name="terms" error={error.terms}>
          I consent to being contacted by the team
        </InputCheckboxElement>

        <ButtonElement>Submit</ButtonElement>
      </FormContainer>
    </div>

);
}
