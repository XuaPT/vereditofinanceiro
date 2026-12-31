import { ptVerdicts } from "../data/verdicts-pt";
import "../index.css";
import { mount } from "../hydrate";
import { VerdictRouter } from "../verdicts/VerdictRouter";

mount(<VerdictRouter locale="pt" verdicts={ptVerdicts} />);
