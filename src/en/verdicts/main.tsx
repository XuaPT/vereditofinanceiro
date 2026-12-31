import { enVerdicts } from "../../data/verdicts-en";
import "../../index.css";
import { mount } from "../../hydrate";
import { VerdictRouter } from "../../verdicts/VerdictRouter";

mount(<VerdictRouter locale="en" verdicts={enVerdicts} />);
