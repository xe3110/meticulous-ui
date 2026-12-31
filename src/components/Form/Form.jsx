import { forwardRef, useCallback, useImperativeHandle, useReducer, useRef } from 'react';
import { styled } from 'styled-components';
import Button from '../Button/Button';
import FormField from './FormField';
import { themeVar } from '../../tokens/theme';

const StyledForm = styled.form`
  color: ${themeVar('textPrimary', 'inherit')};
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => $gap};
`;

const SubmitWrapper = styled.div`
  align-self: flex-start;
`;

const areAllValid = (fields, values) =>
  fields.every(({ id, validate, compProps }) => {
    const value = id in values ? values[id] : (compProps?.defaultValue ?? '');
    return (validate?.(value) ?? null) === null;
  });

const Form = forwardRef(
  (
    {
      fields = [],
      allProps: sharedAllProps = {},
      onSubmit,
      submitLabel = 'Submit',
      disableUntilValid = false,
      gap = '2rem',
      labelMarginBottom = '0.4rem',
      ...rest
    },
    ref
  ) => {
    const valuesRef = useRef(
      Object.fromEntries(fields.map(({ id, compProps }) => [id, compProps?.defaultValue ?? '']))
    );

    // Checked against current values, so a rule may depend on another field
    const isSubmitDisabled = disableUntilValid && !areAllValid(fields, valuesRef.current);
    const [, rerender] = useReducer((n) => n + 1, 0);
    const latestRef = useRef(null);
    latestRef.current = { fields, disableUntilValid, isSubmitDisabled };

    // Stable per-field value callbacks
    const fieldCallbacksRef = useRef({});
    const getFieldCallback = useCallback((id) => {
      if (!fieldCallbacksRef.current[id]) {
        fieldCallbacksRef.current[id] = (value) => {
          valuesRef.current[id] = value;
          const latest = latestRef.current;
          // Only re-render when the submit button has to change
          if (
            latest.disableUntilValid &&
            latest.isSubmitDisabled === areAllValid(latest.fields, valuesRef.current)
          ) {
            rerender();
          }
        };
      }
      return fieldCallbacksRef.current[id];
    }, []);

    // Per-field imperative refs (for submit-time validation + scroll)
    const fieldRefsMap = useRef({});
    const getFieldRef = useCallback((id) => {
      if (!fieldRefsMap.current[id]) {
        fieldRefsMap.current[id] = { current: null };
      }
      return fieldRefsMap.current[id];
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        getValues: () => ({ ...valuesRef.current }),
      }),
      []
    );

    const handleSubmit = useCallback(
      (e) => {
        e.preventDefault();

        let firstInvalidId = null;

        for (const { id } of fields) {
          const fieldRef = fieldRefsMap.current[id];
          const isValid = fieldRef?.current?.triggerValidation() ?? true;
          if (!isValid && !firstInvalidId) firstInvalidId = id;
        }

        if (firstInvalidId) {
          const fieldRef = fieldRefsMap.current[firstInvalidId]?.current;
          fieldRef?.scrollIntoView();
          setTimeout(() => fieldRef?.triggerShake(), 500);
          return;
        }

        onSubmit?.({ ...valuesRef.current });
      },
      [fields, onSubmit]
    );

    return (
      <StyledForm onSubmit={handleSubmit} $gap={gap} noValidate {...rest}>
        {fields.map(({ id, label, component, isMandatory, allProps, compProps, validate }) => (
          <FormField
            key={id}
            ref={getFieldRef(id)}
            label={label}
            component={component}
            isMandatory={isMandatory}
            sharedAllProps={sharedAllProps}
            allProps={allProps}
            compProps={compProps}
            validate={validate}
            onValueChange={getFieldCallback(id)}
            labelMarginBottom={labelMarginBottom}
          />
        ))}
        {onSubmit && (
          <SubmitWrapper>
            <Button type='submit' disabled={isSubmitDisabled}>
              {submitLabel}
            </Button>
          </SubmitWrapper>
        )}
      </StyledForm>
    );
  }
);

Form.displayName = 'Form';

export default Form;
