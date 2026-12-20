import { SimpleForm, Create, TextInput, ReferenceInput, NumberInput, required, SelectInput } from "react-admin";

export const ChallengeCreate = () => {
  return (
    <Create>
      <SimpleForm>
        <TextInput 
          source="question" 
          validate={[required()]} 
          label="Question"
        />
        <SelectInput
          source="type"
          choices={[
            { id: "SELECT", name: "SELECT", },
            { id: "ASSIST", name: "ASSIST", },
            { id: "DRAW", name: "DRAW", },
            { id: "TRACE", name: "TRACE", },
          ]}
          validate={[required()]} 
        />
        <ReferenceInput
          source="lessonId"
          reference="lessons"
        />
        <NumberInput
          source="order"
          validate={[required()]}
          label="Order"
        />
        <TextInput 
          source="audioSrc" 
          label="Audio URL" 
        />
      </SimpleForm>
    </Create>
  );
};
