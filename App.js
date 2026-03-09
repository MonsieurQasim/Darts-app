import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';

export default function App() {
  const [players, setPlayers] = useState(['', '']);
  const [gameType, setGameType] = useState(301);
  const [setSize, setSetSize] = useState(3);
  const [gameStarted, setGameStarted] = useState(false);
  const [currentScores, setCurrentScores] = useState({p1: 301, p2: 301});
  const [legsWon, setLegsWon] = useState({p1: 0, p2: 0});
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [turnScore, setTurnScore] = useState('');
  const [message, setMessage] = useState('');
  const [winner, setWinner] = useState(null);

  const startGame = () => {
    if (!players[0] || !players[1]) {
      Alert.alert('Error', 'Please enter names for both players.');
      return;
    }
    setCurrentScores({p1: gameType, p2: gameType});
    setLegsWon({p1: 0, p2: 0});
    setCurrentPlayer(0);
    setGameStarted(true);
    setMessage('');
    setWinner(null);
  };

  const submitTurn = () => {
    const score = parseInt(turnScore);
    if (isNaN(score) || score < 0 || score > 180) {
      setMessage('Invalid score. Enter 0-180.');
      return;
    }
    const newScores = {...currentScores};
    const playerKey = currentPlayer === 0 ? 'p1' : 'p2';
    newScores[playerKey] -= score;
    if (newScores[playerKey] < 0) {
      setMessage('Bust! Turn skipped.');
      setTurnScore('');
      setCurrentPlayer(1 - currentPlayer);
      return;
    }
    setCurrentScores(newScores);
    if (newScores[playerKey] === 0) {
      // win leg
      const newLegs = {...legsWon};
      newLegs[playerKey]++;
      setLegsWon(newLegs);
      if (newLegs[playerKey] >= setSize) {
        setWinner(players[currentPlayer]);
      } else {
        // reset scores
        setCurrentScores({p1: gameType, p2: gameType});
        setMessage(`${players[currentPlayer]} wins the leg! Scores reset.`);
      }
    } else {
      setMessage('');
    }
    setCurrentPlayer(1 - currentPlayer);
    setTurnScore('');
  };

  const resetGame = () => {
    setGameStarted(false);
    setPlayers(['', '']);
    setGameType(301);
    setSetSize(3);
    setWinner(null);
    setMessage('');
  };

  if (winner) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Winner: {winner}</Text>
        <Text>Legs won: {legsWon.p1} - {legsWon.p2}</Text>
        <Button title="New Game" onPress={resetGame} />
        <StatusBar style="auto" />
      </View>
    );
  }

  if (!gameStarted) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Darts Scoring App</Text>
        <TextInput
          style={styles.input}
          placeholder="Player 1 Name"
          value={players[0]}
          onChangeText={(text) => setPlayers([text, players[1]])}
        />
        <TextInput
          style={styles.input}
          placeholder="Player 2 Name"
          value={players[1]}
          onChangeText={(text) => setPlayers([players[0], text])}
        />
        <Text>Game Type:</Text>
        <Picker
          selectedValue={gameType}
          onValueChange={(itemValue) => setGameType(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="301" value={301} />
          <Picker.Item label="501" value={501} />
        </Picker>
        <Text>Set Size (max legs):</Text>
        <Picker
          selectedValue={setSize}
          onValueChange={(itemValue) => setSetSize(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="1" value={1} />
          <Picker.Item label="3" value={3} />
          <Picker.Item label="5" value={5} />
          <Picker.Item label="7" value={7} />
        </Picker>
        <Button title="Start Game" onPress={startGame} />
        <StatusBar style="auto" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Current Player: {players[currentPlayer]}</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter turn score (0-180)"
        value={turnScore}
        onChangeText={setTurnScore}
        keyboardType="numeric"
      />
      <Button title="Submit Turn" onPress={submitTurn} />
      <Text style={styles.message}>{message}</Text>
      <Text>{players[0]}: {currentScores.p1} (Legs: {legsWon.p1})</Text>
      <Text>{players[1]}: {currentScores.p2} (Legs: {legsWon.p2})</Text>
      <Button title="Reset Game" onPress={resetGame} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    width: '80%',
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  picker: {
    height: 50,
    width: '80%',
    marginBottom: 10,
  },
  message: {
    color: 'red',
    marginVertical: 10,
  },
});
