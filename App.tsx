import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Post from './components/Post';
import postData from './post-data.json'
import { FontAwesome6 } from '@expo/vector-icons';

export default function App() {
  return (
    <SafeAreaView style={{gap:10}}>

      <FlatList
      ListHeaderComponent={
        <View style={{flexDirection:'row', gap: 10, padding: 20, backgroundColor:"lightblue", justifyContent: "space-between"}}>
          <View
           style={{flexDirection:'row', gap: 10}}>
          <FontAwesome6 name="house" size={22} color="white" />
          <Text style={{fontSize:20, fontWeight:"600"}}>I</Text>
          </View>

          <FontAwesome6 name="bars" size={22} color="white"/>

        </View>
      }
      data={postData}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({item}) =>
       <Post
          username={item.username}
          caption={item.caption}
          image={item.image}
          Pro={item.Pro}
        /> 
       }
        contentContainerStyle={{gap:20}}
      />

    </SafeAreaView >
  );
}