import React, { memo, useState } from 'react';
import { Input } from 'antd';
import { FormInstance } from 'antd/es/form/hooks/useForm';

type Props = {
    fieldName: string
    form: FormInstance
    isDisabled: boolean
}

const ImagePicker = memo(({ fieldName, form, isDisabled }:Props) => {
  const [fieldValue, setFieldValue] = useState('');

  return (
    <>
      <Input
        value={fieldValue}
        onChange={(e) => {
          form.setFieldValue(fieldName, e.target.value);
          setFieldValue(e.target.value);
        }}
        disabled={isDisabled}
      />
      <img src={fieldValue} className="mt-3" />
    </>
  );
});

export default ImagePicker;
