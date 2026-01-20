import { View, Text, Image, TouchableOpacity } from "react-native"
import { FontAwesome6 } from "@expo/vector-icons"
import { useState } from "react"

type PostProps = {
    username : string,
    caption : string,
    image? : string,
    Pro : string
}

export default function Post({username, caption, image, Pro }:PostProps) {

    const [like, setLike] = useState(0)

   return (
     <View style={{backgroundColor:"lightgreen", padding:15, borderRadius:8, marginHorizontal:20}}>
         <View style={{flexDirection: "row", gap: 10}}>
            {
               Pro && <Image source={{ uri: Pro }} style={{ width:50, height:50, borderRadius:50, }} />
            }
            <Text style={{fontSize:18, fontWeight:"600", margin:10, flexDirection:"row"}}>{username}</Text>
         </View>


         <Text>{caption}</Text>
         {
            image && <Image source={{uri: image}} style={{width:"100%", height:200}}/>
         }

         <View style={{ marginTop: 10, gap: 10, flexDirection: "row"}}>
            <TouchableOpacity onPress={() => setLike(like + 1)} style={{ flexDirection: "row", gap: 10}}>
               <FontAwesome6 name="heart" size={22} color="red"/>
               <Text style = {{marginLeft: -5}}>{like}</Text>
            </TouchableOpacity>
               <FontAwesome6 name="comment" size={22} color="green" />
               <FontAwesome6 name="share" size={22} color="blue" />
         </View>

      </View>
   )
}