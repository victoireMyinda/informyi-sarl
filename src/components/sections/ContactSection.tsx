import { FormEvent, useState } from "react";
import { Section } from "@/components/layout/Section";
import { Input } from "@/components/ui/Input";
import { TextArea } from "@/components/ui/TextArea";
import { Button } from "@/components/ui/Button";
import { ContactFormValues, Translation } from "@/types";

interface ContactSectionProps {
  dictionary: Translation;
}

const initialFormValues: ContactFormValues = {
  name: "",
  email: "",
  message: ""
};

export const ContactSection = ({ dictionary }: ContactSectionProps) => {
  const [values, setValues] = useState<ContactFormValues>(initialFormValues);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const emailRegex = /^\S+@\S+\.\S+$/;

    if (!values.name.trim() || !emailRegex.test(values.email) || values.message.trim().length < 10) {
      setError(dictionary.contact.formError);
      setSuccess("");
      return;
    }

    setError("");
    setSuccess(dictionary.contact.formSuccess);
    setValues(initialFormValues);
  };

  return (
    <Section id="contact" title={dictionary.contact.title} subtitle={dictionary.contact.subtitle}>
      <div className="grid gap-8 lg:grid-cols-2">
        <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900">
          <Input
            id="name"
            label={dictionary.contact.formName}
            value={values.name}
            onChange={(event) => setValues((previous) => ({ ...previous, name: event.target.value }))}
            required
          />
          <Input
            id="email"
            type="email"
            label={dictionary.contact.formEmail}
            value={values.email}
            onChange={(event) => setValues((previous) => ({ ...previous, email: event.target.value }))}
            required
          />
          <TextArea
            id="message"
            label={dictionary.contact.formMessage}
            value={values.message}
            onChange={(event) => setValues((previous) => ({ ...previous, message: event.target.value }))}
            required
          />

          {error ? <p className="text-sm text-red-500">{error}</p> : null}
          {success ? <p className="text-sm text-emerald-600">{success}</p> : null}

          <Button type="submit">{dictionary.common.send}</Button>
        </form>

        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Phone</p>
            <ul className="mt-2 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>+243816644420 (WhatsApp)</li>
              <li>+243852583009</li>
              <li>+243992691317</li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Email</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">myindavictoire@gmail.com</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Map</p>
            <div className="mt-2 h-48 rounded-xl bg-slate-100 dark:bg-slate-800" aria-label="Map placeholder" />
          </div>
        </div>
      </div>
    </Section>
  );
};
