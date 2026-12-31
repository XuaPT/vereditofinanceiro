import { brVerdicts } from "../../data/verdicts-br";
import "../../index.css";
import { mount } from "../../hydrate";
import { VerdictRouter } from "../../verdicts/VerdictRouter";

mount(<VerdictRouter locale="br" verdicts={brVerdicts} />);
