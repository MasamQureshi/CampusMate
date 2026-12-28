import React from 'react';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import PrimaryButton from './PrimaryButton';
import { day, time } from '../utils';

export default function Picker({ label, value, change, mode = 'time' }) {
  return <PrimaryButton variant="outline" title={label + ' · ' + (mode === 'date' ? day(value) : time(value))}
    onPress={() => DateTimePickerAndroid.open({
      value, mode, onValueChange: (_, date) => {
        date.setSeconds(0, 0);
        change(date);
      },
    })} />;
}
