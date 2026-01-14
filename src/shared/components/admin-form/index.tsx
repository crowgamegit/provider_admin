import React, { memo } from 'react';
import {
  Button, Form, Input, Tag,
} from 'antd';
import { FormInstance } from 'antd/es/form/hooks/useForm';
import TextArea from 'antd/es/input/TextArea';
import { FormField } from '../../types/form.ts';
import ImagePicker from './form-elements/image-picker/index.tsx';

type Props = {
  fields: FormField[]
  form: FormInstance
  onFinish: (_: any)=> void
  isLoading: boolean
  onChange?: (_?: any)=> void
}

const AdminForm = memo(({
  fields, form, onFinish, isLoading, onChange,
}: Props) => {
  const getFormElement = ({
    type, name, isDisabled, defaultValue,
  }: Partial<FormField>) => {
    switch (type) {
      case 'text':
        return <Input disabled={isDisabled} />;
      case 'tag':
        return <Tag color="geekblue">{defaultValue}</Tag>;
      case 'number':
        return <Input type="number" disabled={isDisabled} />;
      case 'textarea':
        return <TextArea maxLength={4000} disabled={isDisabled} />;
      case 'image':
        return (
          <ImagePicker fieldName={name} form={form} isDisabled={isDisabled} />
        );
      default:
        return null;
    }
  };

  return (
    <Form
      form={form}
      onFinish={onFinish}
      onFieldsChange={onChange}
    >
      {fields.map(({
        name, isRequired, type, label, defaultValue, isDisabled,
      }) => (
        <Form.Item
          rules={[{ required: isRequired }]}
          key={name}
          name={name}
          label={label}
          required={isRequired}
          initialValue={defaultValue}
        >
          {getFormElement({
            type, name, isDisabled, defaultValue,
          })}
        </Form.Item>
      ))}
      <div className="flex justify-end">
        <Button htmlType="submit" type="primary" disabled={isLoading} loading={isLoading}>Submit</Button>
      </div>
    </Form>
  );
});

export default AdminForm;
