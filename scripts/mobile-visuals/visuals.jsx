import { registerRootComponent } from 'expo';
import React,{useState,useEffect} from 'react';
import { View, Pressable, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { I18nProvider,useI18n } from './src/i18n';
import Messages from './app/(tabs)/messages';
import Calls from './app/(tabs)/calls';
import Dialer from './app/(tabs)/dialer';
import Voicemail from './app/(tabs)/voicemail';
import Activity from './app/activity';
import ChooseNumber from './app/(onboarding)/number';
import ActiveCall from './app/call';
import {screen} from './fixtures';
const deck=[['messages',Messages],['appels',Calls],['clavier',Dialer],['vocale',Voicemail],['historique',Activity],['indicatifs',ChooseNumber],['solde',ActiveCall]];
function Showcase(){
  const [step,setStep]=useState(0);
  const {lang,setLang}=useI18n();
  useEffect(()=>{if(lang!=='fr')void setLang('fr')},[lang,setLang]);
  const [title,Scene]=deck[step];
  screen.title=title;
  return <View style={{flex:1,backgroundColor:"#060D1F"}}>
    <View style={{flex:1}}><Scene key={title}/></View>
    <SafeAreaView edges={["bottom"]} style={{backgroundColor:'#F5C045'}}>
      <Pressable accessibilityRole="button" accessibilityLabel={'Exemple '+title}
        style={{minHeight:48,justifyContent:'center',alignItems:'center'}} onPress={()=>setStep((step+1)%deck.length)}>
        <Text style={{color:'#112544',fontSize:15,fontWeight:'700'}}>EXEMPLE FICTIF   ·   {step+1} / {deck.length}    ›</Text>
      </Pressable>
    </SafeAreaView>
  </View>
}
function ShowcaseApp(){return <SafeAreaProvider><I18nProvider><Showcase/></I18nProvider></SafeAreaProvider>}
registerRootComponent(ShowcaseApp)
