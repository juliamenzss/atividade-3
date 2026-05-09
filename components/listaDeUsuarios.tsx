import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { usersMock } from '../data/userMock';
import UserCard from './userCard';

export default function ListaDeUsuarios() {
  const [usuarios, setUsuarios] = useState(usersMock);

  const handleStatusChange = (id: number) => {
    setUsuarios((usuariosAnteriores: any) =>
      usuariosAnteriores.map((usuario: any) =>
        usuario.id === id
          ? {
              ...usuario,
              status: !usuario.status,
            }
          : usuario
      )
    );
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.titulo}>
        Usuários
      </Text>

      <ScrollView
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.container}>
          {usuarios.map((usuario: any) => (
            <UserCard
              key={usuario.id}
              id={usuario.id}
              nome={usuario.nome}
              profissao={usuario.profissao}
              status={usuario.status}
              avatar={usuario.avatar}
              onToggleStatus={handleStatusChange}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#39283d',
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 24,
  },

  container: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 16,
    paddingBottom: 30,
  },
});