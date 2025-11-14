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

type Errors = {
  firstname?: boolean;
  lastname?: boolean;
  email?: boolean;
  query?: boolean;
  terms?: boolean;
};

type Inputs = {
  firstname: string;
  lastname: string;
  email: string;
  query: string;
  msg: string;
  terms: boolean;
};

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [inputs, setInputs] = useState<Inputs>({
    firstname: "",
    lastname: "",
    email: "",
    query: "",
    msg: "",
    terms: false,
  });

  function handleInputs(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;

    if (e.target instanceof HTMLInputElement && e.target.type === "checkbox") {
      const checked = e.target.checked;
      setInputs((pS) => ({ ...pS, [name]: checked }));
      return;
    }

    setInputs((pS) => ({ ...pS, [name]: value }));
  }

  function handleData() {
    const data = inputs;

    const newErrors: { [key: string]: boolean } = {};

    if (!inputs.firstname || inputs.firstname === "") {
      newErrors.firstname = true;
    }

    if (!inputs.lastname || inputs.lastname === "") {
      newErrors.lastname = true;
    }

    if (!inputs.email || inputs.email === "") {
      newErrors.email = true;
    }

    if (!inputs.query || inputs.query === "") {
      newErrors.query = true;
    }

    if (!inputs.terms) {
      newErrors.terms = true;
    }

    const hasErrors = Object.keys(newErrors).length > 0;

    if (hasErrors) {
      setErrors(newErrors);
      console.log("ERRORS!");
      return;
    }

    setErrors({});

    console.log("Data is legit:", data);
  }

  return (
    <div className="flex flex-col gap-8 rounded-md bg-white p-5">
      <h1 className="text-2xl font-semibold">Contact Us</h1>
      <FormContainer handleData={handleData}>
        <InputTextContainer>
          <InputTextElement
            name="firstname"
            type="text"
            error={errors.firstname}
            onChange={handleInputs}
            value={inputs.firstname}
          >
            First name
          </InputTextElement>
          <InputTextElement
            name="lastname"
            type="text"
            error={errors.lastname}
            onChange={handleInputs}
            value={inputs.lastname}
          >
            Last name
          </InputTextElement>
        </InputTextContainer>
        <InputTextElement
          name="email"
          type="email"
          error={errors.email}
          onChange={handleInputs}
          value={inputs.email}
        >
          Email address
        </InputTextElement>
        <FieldSetElement>
          <LegendComponent>Query Type</LegendComponent>
          <RadioElementContainer error={errors.query}>
            <InputRadioElement
              name="query"
              id="general"
              onChange={handleInputs}
              selectedValue={inputs.query}
            >
              General Enquiry
            </InputRadioElement>
            <InputRadioElement
              name="query"
              id="support"
              onChange={handleInputs}
              selectedValue={inputs.query}
            >
              Support Request
            </InputRadioElement>
          </RadioElementContainer>
        </FieldSetElement>

        <TextAreaElement name="msg">Message</TextAreaElement>

        <InputCheckboxElement
          name="terms"
          error={errors.terms}
          onChange={handleInputs}
          selectedValue={inputs.terms}
        >
          I consent to being contacted by the team
        </InputCheckboxElement>

        <ButtonElement>Submit</ButtonElement>
      </FormContainer>
    </div>
  );
}
