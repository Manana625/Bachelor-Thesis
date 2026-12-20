import { List, Datagrid, TextField, NumberField, SelectField } from "react-admin";

export const BadgeList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="title" />
      <SelectField
                source="obtainType"
                choices={[
                  { id: "xp", name: "XP", },
                  { id: "streak", name: "Streak", },
                ]}
              />
      <NumberField source="value" />
      <TextField source="unlockCondition" />
      <TextField source="description" />
      <TextField source="imageSrc" />
    </Datagrid>
  </List>
);
