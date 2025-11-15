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
  firstname?: string;
  lastname?: string;
  email?: string;
  query?: string;
  terms?: string;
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
  const [sent, setSent] = useState(false);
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

    //VALIDATION
    const newErrors: { [key: string]: string } = {};

    if (!inputs.firstname || inputs.firstname === "") {
      newErrors.firstname = "First name is required";
    }

    if (!inputs.lastname || inputs.lastname === "") {
      newErrors.lastname = "Last name is required";
    }

    if (!inputs.email || inputs.email === "") {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(inputs.email)) {
      newErrors.email = "Email format is incorrect";
    }

    if (!inputs.query) {
      newErrors.query = "This field is required";
    }

    if (!inputs.terms) {
      newErrors.terms = "Please accent the terms";
    }

    const hasErrors = Object.keys(newErrors).length > 0;

    if (hasErrors) {
      setErrors(newErrors);
      console.log("ERRORS!");
      return;
    }

    setErrors({});

    console.log("Data is legit:", data);
    setSent(true);
  }

  return (
    <div className="flex flex-col gap-8 rounded-md bg-white p-5 md:w-[900px] md:p-10">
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

        {!sent && <ButtonElement>Submit</ButtonElement>}
      </FormContainer>
      {sent && (
        <p className="text-my-green-600 text-center text-xl font-bold">
          Thank you for contacting us! We will get back to you as soon as
          possible.
        </p>
      )}
    </div>
  );
}
