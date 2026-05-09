import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

interface UsuarioProps {
  id: number;
  nome: string;
  profissao: string;
  status: boolean;
  avatar: string;
  onToggleStatus: (id: number) => void;
}

export default function UserCard({
  id,
  nome,
  profissao,
  status,
  avatar,
  onToggleStatus,
}: UsuarioProps) {
  return (
    <View
      style={[
        styles.card,
        !status && styles.cardOffline,
      ]}
    >
      <View style={styles.infoContainer}>
        <View
          style={[
            styles.avatar,
            {
              backgroundColor: status
                ? '#22c55e'
                : '#64748b',
            },
          ]}
        >
          <Text style={styles.iniciais}>
            {nome[0]}
          </Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.nome}>
            {nome}
          </Text>

          <Text style={styles.cargo}>
            {profissao}
          </Text>

          {/* STATUS */}
          <Text
            style={[
              styles.status,
              {
                color: status
                  ? '#22c55e'
                  : '#ef4444',
              },
            ]}
          >
            {status
              ? '🟢 Online'
              : '🔴 Offline'}
          </Text>
        </View>
      </View>

      {/* BOTÃO */}
      <TouchableOpacity
        style={[
          styles.botao,
          {
            backgroundColor: status
              ? '#ef4444'
              : '#22c55e',
          },
        ]}
        onPress={() => onToggleStatus(id)}
      >
        <Text style={styles.botaoTexto}>
          {status ? 'Ficar Offline' : 'Ficar Online'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#5b2a62',
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#ea98f4',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 5,
    shadowRadius: 6
  },

  cardOffline: {
    opacity: 0.6,
  },
  
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  iniciais: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  textContainer: {
    flex: 1,
  },

  nome: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  cargo: {
    color: '#d8b4fe',
    fontSize: 14,
    marginTop: 4,
  },

  status: {
    fontSize: 14,
    marginTop: 8,
    fontWeight: 'bold',
  },

  botao: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginLeft: 12,
  },

  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
});