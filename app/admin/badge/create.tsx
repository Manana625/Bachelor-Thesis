import { Create, SimpleForm, TextInput, NumberInput, required, SelectInput } from "react-admin";

export const BadgeCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="title" validate={[required()]} />
      <SelectInput
        source="obtainType"
        validate={[required()]}
        choices={[
          { id: "xp", name: "XP", },
          { id: "streak", name: "Streak", },
        ]}
      />
      <NumberInput source="value" validate={[required()]} />
      <TextInput source="unlockCondition" validate={[required()]} />
      <TextInput source="description" />
      <TextInput source="imageSrc" validate={[required()]} />
    </SimpleForm>
  </Create>
);
