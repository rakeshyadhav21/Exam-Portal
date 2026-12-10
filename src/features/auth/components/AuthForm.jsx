import Button from "../../../components/common/Button";
import Input from "../../../components/common/Input";

const AuthForm = ({
  fields = [],
  values = {},
  onChange,
  onSubmit,
  submitLabel = "Continue",
  loading = false,
  children,
}) => (
  <form
    className="space-y-5"
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit?.(values);
    }}
  >
    {fields.map((field) => (
      <Input
        key={field.name}
        {...field}
        value={values[field.name] ?? ""}
        onChange={(event) => onChange?.(field.name, event.target.value)}
      />
    ))}

    {children}

    <Button type="submit" block loading={loading}>
      {submitLabel}
    </Button>
  </form>
);

export default AuthForm;
