import FormClassique from "./FormClassique";
import FormHookForm from "./FormHookForm";
export default function Comparaison() {
    return (
        <div>
            <h1>Sans Hook Form </h1>
            <FormClassique />
            <h1>Avec Hook Form </h1>
            <FormHookForm />
        </div>
    );
}