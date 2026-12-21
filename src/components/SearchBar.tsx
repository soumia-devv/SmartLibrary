import { TextInput, StyleSheet } from 'react-native';

type Props = { value: string; onChangeText: (value: string) => void };

export function SearchBar({ value, onChangeText }: Props) {
  return (
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChangeText}
      placeholder="Rechercher par titre ou auteur"
    />
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginVertical: 10 },
});
