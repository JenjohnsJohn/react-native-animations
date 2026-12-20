import React from 'react';
import {View,Text,Button,Animated,NativeModules,TextInput} from 'react-native';
const model = require('./model');
export default function App(){
  const alpha=React.useRef(new Animated.Value(1)).current;
  const [visible,toggle]=React.useState(true);
  React.useEffect(()=>{
    const animation=Animated.timing(alpha,{toValue:model(visible),duration:220,useNativeDriver:true});
    animation.start();
    return ()=>animation.stop();
  },[visible,alpha]);
  return <View style={{padding:60}}><Animated.Text style={{opacity:alpha}}>Preview</Animated.Text>
    <Button title="Toggle emphasis" onPress={()=>toggle(!visible)}/></View>;
}
