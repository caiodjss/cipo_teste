import { useEffect, useRef, useState } from 'react';
import { Animated, Linking, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

const P = {
  wine:'#762F2B', terracotta:'#A84A35', coral:'#C85F43', moss:'#60724A',
  ocean:'#176B70', gold:'#B88A42', cream:'#F5F1E5', paper:'#FCFBF7', ink:'#26352F', muted:'#66736D', line:'#DDDCCF'
};

const hero=[require('./assets/1.jpg'),require('./assets/2.jpg'),require('./assets/3.jpg'),require('./assets/4.jpg')];
const proposal=[require('./assets/7.jpg'),require('./assets/8.jpg'),require('./assets/9.jpg'),require('./assets/10.jpg'),require('./assets/11.jpg'),require('./assets/12.jpg')];
const proposalNames=['Grupos pequenos por faixa etária','Dinâmicas de situações reais do dia a dia','Integração com família e escola','Ambiente lúdico e acolhedor','Jogos e atividades cooperativas','Dinâmicas de regulação emocional'];
const nav=['Sobre','Proposta','Metodologia','Equipe'];

export default function CipoRefined(){
 const {width}=useWindowDimensions(); const compact=width<760;
 const scrollRef=useRef<any>(null); const sectionY=useRef<Record<string,number>>({});
 const [slide,setSlide]=useState(0); const [tab,setTab]=useState(0); const [menu,setMenu]=useState(false);
 const fade=useRef(new Animated.Value(1)).current;
 useEffect(()=>{const timer=setInterval(()=>setSlide(v=>(v+1)%hero.length),5600);return()=>clearInterval(timer)},[]);
 useEffect(()=>{fade.setValue(.35);Animated.timing(fade,{toValue:1,duration:650,useNativeDriver:false}).start()},[slide]);
 const open=(url:string)=>Linking.openURL(url);
 const scrollTo=(name:string)=>{setMenu(false);scrollRef.current?.scrollTo({y:sectionY.current[name]||0,animated:true})};
 const tabs=['Psicodrama','Terapia do Esquema','Neuropsicologia'];
 const tabText=[
  'O Psicodrama aposta na ação. Ao vivenciar situações de forma concreta, a criança compreende melhor suas emoções e experimenta novos modos de se relacionar. O ambiente seguro permite experimentar, errar, revisar e tentar novamente.',
  'A Terapia do Esquema identifica padrões emocionais e relacionais que podem dificultar a convivência. O trabalho promove respostas mais saudáveis e relações mais flexíveis, acolhedoras e equilibradas.',
  'A Neuropsicologia contribui para compreender atenção, memória, controle executivo e outros processos que influenciam diretamente a forma como a criança participa das relações sociais.'
 ];
 const children=['se sentem isoladas ou com dificuldade para se conectar com colegas','demonstram agressividade em situações de frustração','apresentam timidez excessiva que limita interações','expressam dificuldade para compartilhar espaços e atenção','apresentam ansiedade em contextos sociais','demonstram dificuldade para expressar necessidades','expressam baixa tolerância a críticas ou discordâncias'];
 const parents=['buscam orientação para estimular habilidades sociais em casa','desejam entender melhor os desafios sociais dos filhos','precisam de estratégias para lidar com conflitos entre irmãos ou colegas'];
 const methods=[['Avaliação Inicial','Entrevista com pais e/ou responsáveis para compreender demandas, desafios e a realidade da criança'],['Sessões individuais infantis','Desenvolvimento de vínculo com as terapeutas e compreensão aprofundada do comportamento da criança'],['Sessões semanais em grupo','Grupos de até 6 crianças, com encontros de 1h30min'],['Avaliações','Feedback periódico aos pais e avaliações trimestrais']];

 return <View style={s.page}>
  <ScrollView ref={scrollRef} contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
   <View style={[s.header,compact&&s.headerCompact]}>
    <Pressable accessibilityRole="button" accessibilityLabel="Ir para o início" style={s.brand} onPress={()=>scrollRef.current?.scrollTo({y:0,animated:true})}><Text style={s.brandWord}>cipó</Text><View style={s.brandDivider}/><Text style={s.brandCaption}>{'grupo terapêutico\npara desenvolvimento\nde habilidades sociais'}</Text></Pressable>
    {compact?<Pressable accessibilityRole="button" accessibilityLabel={menu?'Fechar menu':'Abrir menu'} onPress={()=>setMenu(v=>!v)} style={s.menuButton}><Text style={s.menuText}>{menu?'×':'☰'}</Text></Pressable>:<View style={s.desktopNav}>{nav.map(n=><Pressable key={n} accessibilityRole="button" onPress={()=>scrollTo(n)} style={s.navButton}><Text style={s.navText}>{n}</Text></Pressable>)}</View>}
   </View>
   {menu&&compact&&<View style={s.mobileMenu}>{nav.map(n=><Pressable key={n} accessibilityRole="button" onPress={()=>scrollTo(n)} style={s.mobileMenuItem}><Text style={s.mobileMenuText}>{n}</Text></Pressable>)}</View>}

   <View style={[s.hero,compact&&s.heroCompact]} accessibilityLabel="Galeria de fotos do espaço terapêutico">
    <Animated.Image source={hero[slide]} resizeMode="cover" style={[s.heroImage,{opacity:fade}]} accessibilityLabel="Atividades do grupo terapêutico"/>
    <View style={s.heroShade}/><View style={s.heroControls}>{hero.map((_,i)=><Pressable key={i} accessibilityRole="button" accessibilityLabel={`Mostrar imagem ${i+1}`} onPress={()=>setSlide(i)}><View style={[s.dot,slide===i&&s.dotActive]}/></Pressable>)}</View>
   </View>

   <View style={[s.intro,compact&&s.stack]} onLayout={e=>sectionY.current.Sobre=e.nativeEvent.layout.y}>
    <Animated.Image source={require('./assets/1.jpg')} resizeMode="cover" style={[s.introImage,compact&&s.fullWidth]} accessibilityLabel="Ambiente terapêutico do Cipó"/>
    <View style={[s.introCopy,compact&&s.fullWidth]}>
     <View style={s.eyebrow}><View style={s.eyebrowLine}/><Text style={s.eyebrowText}>LUDICIDADE E AFETO</Text></View>
     <Text accessibilityRole="header" style={s.displayTitle}>Construindo as habilidades sociais da criança na união do lúdico com o terapêutico</Text>
     <Text style={s.lead}>No Cipó, preparamos as crianças para interações saudáveis no dia a dia. Esse trabalho acontece por meio de quatro pilares:</Text>
     <View style={s.pillarGrid}>{[['●','Socialização','Aprender no convívio em grupo'],['≋','Comunicação Assertiva','Saber expressar aquilo que se sente'],['◒','Resolução de Conflitos','Construir soluções e lidar com frustrações'],['♡','Empatia','Respeitar diferenças e enxergar o outro']].map(p=><View key={p[1]} style={s.pillar}><Text style={s.pillarIcon}>{p[0]}</Text><Text style={s.pillarTitle}>{p[1]}</Text><Text style={s.pillarText}>{p[2]}</Text></View>)}</View>
    </View>
   </View>

   <View style={s.proposalSection} onLayout={e=>sectionY.current.Proposta=e.nativeEvent.layout.y}>
    <View style={s.sectionHeader}><Text style={s.sectionSymbol}>✦</Text><Text accessibilityRole="header" style={s.sectionTitle}>Uma proposta para acompanhar de perto a evolução da criança</Text></View>
    <View style={[s.proposalGrid,compact&&s.proposalGridCompact]}>{proposalNames.map((name,i)=><View key={name} style={[s.proposalCard,compact&&s.proposalCardCompact]}><Animated.Image source={proposal[i]} resizeMode="cover" style={s.proposalImage} accessibilityLabel={name}/><View style={s.proposalLabel}><Text style={s.proposalText}>{name}</Text></View></View>)}</View>
   </View>

   <View style={[s.audience,compact&&s.stack]}>
    <View style={[s.audienceCard,s.audienceGreen]}><Text accessibilityRole="header" style={s.audienceTitle}>Indicado para crianças que...</Text>{children.map(item=><View key={item} style={s.audienceItem}><View style={s.itemDot}/><Text style={s.audienceText}>{item}</Text></View>)}</View>
    <View style={[s.audienceCard,s.audienceBlue]}><Text accessibilityRole="header" style={s.audienceTitle}>Indicado para pais e cuidadores que...</Text>{parents.map(item=><View key={item} style={s.audienceItem}><View style={s.itemDotBlue}/><Text style={s.audienceText}>{item}</Text></View>)}</View>
   </View>

   <View style={s.methodSection} onLayout={e=>sectionY.current.Metodologia=e.nativeEvent.layout.y}>
    <Text accessibilityRole="header" style={s.methodTitle}>Metodologia</Text>
    <View style={[s.methodGrid,compact&&s.methodGridCompact]}>{methods.map((m,i)=><View key={m[0]} style={s.methodCard}><View style={s.step}><Text style={s.stepText}>{i+1}</Text></View><Text style={s.methodCardTitle}>{m[0]}</Text><Text style={s.methodText}>{m[1]}</Text></View>)}</View>
    <Text style={s.referral}>Aceitamos encaminhamentos de psicólogos, pediatras e escolas</Text>
   </View>

   <View style={s.theorySection}>
    <Text accessibilityRole="header" style={s.theoryTitle}>Referenciais teóricos</Text>
    <View style={[s.tabs,compact&&s.tabsCompact]}>{tabs.map((name,i)=><Pressable key={name} accessibilityRole="tab" accessibilityState={{selected:tab===i}} onPress={()=>setTab(i)} style={[s.tab,tab===i&&s.tabActive]}><Text style={[s.tabText,tab===i&&s.tabTextActive]}>{name}</Text></Pressable>)}</View>
    <View style={s.tabBody} accessibilityRole="tabpanel"><View style={s.quoteMark}><Text style={s.quoteText}>“</Text></View><Text style={s.tabParagraph}>{tabText[tab]}</Text></View>
   </View>

   <View style={s.teamSection} onLayout={e=>sectionY.current.Equipe=e.nativeEvent.layout.y}>
    <Text accessibilityRole="header" style={s.teamTitle}>Quem faz o Cipó</Text>
    <View style={[s.teamGrid,compact&&s.teamGridCompact]}>{[
     [require('./assets/13.jpg'),'Bianca Paixão','CRP 03-26744','Psicóloga formada pela Bahiana de Medicina e Saúde Pública, com estudo de neuropsicologia na HC-FMUSP.'],
     [require('./assets/14.jpg'),'Laís Paixão','CRP 03-14968','Psicóloga psicodramatista pela ASBAP e formada pela Escola Bahiana de Medicina e Saúde Pública.']
    ].map(person=><View key={person[1] as string} style={s.teamCard}><View style={s.teamCopy}><Text style={s.teamName}>{person[1]}</Text><Text style={s.teamCrp}>{person[2]}</Text><View style={s.teamLine}/><Text style={s.teamText}>{person[3]}</Text></View><Animated.Image source={person[0] as any} resizeMode="cover" style={s.teamImage} accessibilityLabel={`Foto de ${person[1]}`}/></View>)}</View>
   </View>

   <View style={s.footer}><View style={s.footerContent}><Text style={s.footerBrand}>Cipó Grupo Terapêutico</Text><Text style={s.footerText}>{'Edifício Empresarial Costa Andrade\nRua Cel. Almerindo Rehem, 126 - Sala 311\nCaminho das Árvores, Salvador - BA, 41820-768'}</Text><Pressable accessibilityRole="link" onPress={()=>open('tel:+5571993355875')}><Text style={s.footerLink}>(71) 99335-5875</Text></Pressable><Pressable accessibilityRole="link" onPress={()=>open('mailto:cipogrupoterapeutico@gmail.com')}><Text style={s.footerLink}>cipogrupoterapeutico@gmail.com</Text></Pressable></View><Text style={s.footerLogo}>cipó</Text></View>
  </ScrollView>

  <View style={[s.actionBar,compact&&s.actionBarCompact]}><Pressable accessibilityRole="button" style={[s.actionButton,compact&&s.actionButtonCompact,s.registration]} onPress={()=>open('https://docs.google.com/forms/d/e/1FAIpQLSfWBtYHGfC2uEoBBWxnfjnTqzRGt2N_RKj8Msib-_sYrMwMEw/viewform')}><Text style={s.actionText}>Inscrições</Text></Pressable><Pressable accessibilityRole="button" style={[s.actionButton,compact&&s.actionButtonCompact,s.whatsapp]} onPress={()=>open('http://wa.me/5571993355875')}><Text style={s.actionText}>Fale com a gente</Text></Pressable></View>
 </View>
}

const s=StyleSheet.create({
 page:{flex:1,backgroundColor:P.paper},scroll:{alignItems:'stretch'},header:{height:118,width:'92%',maxWidth:1180,alignSelf:'center',flexDirection:'row',alignItems:'center',justifyContent:'space-between'},headerCompact:{height:92},brand:{flexDirection:'row',alignItems:'center'},brandWord:{fontFamily:'Georgia',fontSize:62,fontStyle:'italic',color:P.terracotta,letterSpacing:-4},brandDivider:{height:48,width:1,backgroundColor:P.line,marginHorizontal:14},brandCaption:{fontSize:11,lineHeight:15,color:P.muted},desktopNav:{flexDirection:'row',gap:8},navButton:{paddingHorizontal:12,paddingVertical:10},navText:{fontSize:14,fontWeight:'700',color:P.ink},menuButton:{width:42,height:42,borderRadius:21,borderWidth:1,borderColor:P.line,alignItems:'center',justifyContent:'center'},menuText:{fontSize:22,color:P.wine},mobileMenu:{position:'absolute',zIndex:20,top:82,right:'4%',width:180,backgroundColor:'#FFF',borderRadius:16,padding:8,elevation:8,shadowColor:'#000',shadowOpacity:.12,shadowRadius:12},mobileMenuItem:{paddingVertical:12,paddingHorizontal:14,borderBottomWidth:1,borderBottomColor:'#EEE'},mobileMenuText:{fontSize:15,fontWeight:'700',color:P.ink},
 hero:{width:'92%',maxWidth:1180,height:390,alignSelf:'center',overflow:'hidden',borderRadius:18,marginBottom:8},heroCompact:{height:240,borderRadius:12},heroImage:{width:'100%',height:'100%'},heroShade:{position:'absolute',left:0,right:0,bottom:0,height:72,backgroundColor:'#1D332D33'},heroControls:{position:'absolute',bottom:12,left:0,right:0,flexDirection:'row',justifyContent:'center',gap:7},dot:{width:7,height:7,borderRadius:4,backgroundColor:'#FFFFFFAA'},dotActive:{width:22,backgroundColor:'#FFF'},
 intro:{width:'92%',maxWidth:1180,alignSelf:'center',flexDirection:'row',gap:48,paddingVertical:64},stack:{flexDirection:'column'},fullWidth:{width:'100%'},introImage:{width:'41%',height:430,borderRadius:20},introCopy:{flex:1,justifyContent:'center'},eyebrow:{flexDirection:'row',alignItems:'center',marginBottom:12},eyebrowLine:{width:38,height:2,backgroundColor:P.gold,marginRight:10},eyebrowText:{fontSize:10,fontWeight:'800',letterSpacing:2,color:P.moss},displayTitle:{fontFamily:'Georgia',fontSize:34,lineHeight:43,color:P.wine,marginBottom:16},lead:{fontSize:18,lineHeight:27,color:'#4E5A55',marginBottom:18},pillarGrid:{flexDirection:'row',flexWrap:'wrap',marginHorizontal:-7},pillar:{width:'50%',padding:7,alignItems:'center'},pillarIcon:{height:40,fontSize:29,color:P.coral,textAlign:'center'},pillarTitle:{fontSize:14,fontWeight:'800',color:P.moss,textAlign:'center'},pillarText:{fontSize:13,lineHeight:18,color:P.muted,textAlign:'center',marginTop:4},
 proposalSection:{backgroundColor:P.coral,paddingVertical:72,alignItems:'center'},sectionHeader:{alignItems:'center',marginBottom:38},sectionSymbol:{fontSize:42,color:'#EEC97A',marginBottom:8},sectionTitle:{width:'86%',maxWidth:760,fontFamily:'Georgia',fontSize:34,lineHeight:42,color:'#FFF',textAlign:'center'},proposalGrid:{width:'92%',maxWidth:980,flexDirection:'row',flexWrap:'wrap',justifyContent:'center',gap:16},proposalGridCompact:{gap:10},proposalCard:{width:300,height:186,flexDirection:'row',borderRadius:22,overflow:'hidden',backgroundColor:'#B4513A'},proposalCardCompact:{width:'48%',height:170},proposalImage:{width:'50%',height:'100%'},proposalLabel:{width:'50%',padding:14,justifyContent:'center'},proposalText:{fontSize:14,lineHeight:20,color:'#FFF',fontWeight:'800'},
 audience:{width:'92%',maxWidth:1180,alignSelf:'center',flexDirection:'row',gap:22,paddingVertical:64},audienceCard:{flex:1,borderRadius:24,paddingVertical:36,paddingHorizontal:32},audienceGreen:{backgroundColor:P.moss},audienceBlue:{backgroundColor:P.ocean},audienceTitle:{fontFamily:'Georgia',fontSize:27,lineHeight:35,color:'#FFF',marginBottom:18},audienceItem:{flexDirection:'row',alignItems:'flex-start',borderBottomWidth:1,borderBottomColor:'#FFFFFF25',paddingVertical:11},itemDot:{width:7,height:7,borderRadius:4,backgroundColor:'#E4C16F',marginTop:7,marginRight:10},itemDotBlue:{width:7,height:7,borderRadius:4,backgroundColor:'#9FD2CF',marginTop:7,marginRight:10},audienceText:{flex:1,fontSize:15,lineHeight:22,color:'#FFF'},
 methodSection:{backgroundColor:P.cream,alignItems:'center',paddingVertical:68,paddingHorizontal:'4%'},methodTitle:{fontFamily:'Georgia',fontSize:36,color:P.moss,marginBottom:30},methodGrid:{width:'100%',maxWidth:1100,flexDirection:'row',gap:14},methodGridCompact:{flexWrap:'wrap'},methodCard:{flex:1,minWidth:180,minHeight:250,backgroundColor:'#FFF',borderRadius:22,padding:22,alignItems:'center',borderWidth:1,borderColor:'#E6DFC9'},step:{width:46,height:46,borderRadius:23,backgroundColor:P.gold,alignItems:'center',justifyContent:'center'},stepText:{color:'#FFF',fontWeight:'800'},methodCardTitle:{fontSize:17,fontWeight:'800',color:P.wine,textAlign:'center',marginTop:16},methodText:{fontSize:14,lineHeight:21,color:P.muted,textAlign:'center',marginTop:10},referral:{fontFamily:'Georgia',fontSize:18,color:P.moss,marginTop:34,textAlign:'center'},
 theorySection:{width:'92%',maxWidth:1180,alignSelf:'center',alignItems:'center',paddingVertical:68},theoryTitle:{fontFamily:'Georgia',fontSize:36,color:P.wine,marginBottom:24},tabs:{flexDirection:'row',justifyContent:'center',borderBottomWidth:1,borderBottomColor:P.line,width:'100%'},tabsCompact:{flexWrap:'wrap'},tab:{paddingVertical:12,paddingHorizontal:20,borderBottomWidth:3,borderBottomColor:'transparent'},tabActive:{borderBottomColor:P.coral},tabText:{fontSize:14,fontWeight:'700',color:'#7A817D'},tabTextActive:{color:P.wine},tabBody:{maxWidth:820,minHeight:170,marginTop:30,backgroundColor:'#FFF',borderRadius:24,padding:32,borderWidth:1,borderColor:'#E7E3D9',flexDirection:'row'},quoteMark:{width:48},quoteText:{fontFamily:'Georgia',fontSize:76,lineHeight:72,color:P.gold},tabParagraph:{flex:1,fontSize:16,lineHeight:27,color:'#59645F'},
 teamSection:{backgroundColor:'#EFBF67',alignItems:'center',paddingVertical:68,paddingHorizontal:'4%'},teamTitle:{fontFamily:'Georgia',fontSize:36,color:P.wine,marginBottom:32},teamGrid:{width:'100%',maxWidth:1050,gap:18},teamGridCompact:{gap:14},teamCard:{width:'100%',height:270,flexDirection:'row',backgroundColor:P.paper,borderRadius:28,overflow:'hidden'},teamCopy:{flex:1,padding:34,justifyContent:'center'},teamName:{fontFamily:'Georgia',fontSize:27,color:P.wine},teamCrp:{fontSize:12,fontWeight:'800',color:P.coral,marginTop:5},teamLine:{width:44,height:2,backgroundColor:P.gold,marginVertical:16},teamText:{fontSize:15,lineHeight:23,color:'#5B6661'},teamImage:{width:'36%',height:'100%'},
 footer:{backgroundColor:'#E7EEE9',paddingVertical:44,paddingHorizontal:'8%',flexDirection:'row',justifyContent:'space-between',alignItems:'center'},footerContent:{maxWidth:600},footerBrand:{fontSize:19,fontWeight:'800',color:P.ink,marginBottom:10},footerText:{fontSize:13,lineHeight:20,color:P.muted,marginTop:4},footerLink:{fontSize:13,lineHeight:20,color:P.ocean,marginTop:4},footerLogo:{fontFamily:'Georgia',fontSize:64,fontStyle:'italic',color:P.terracotta},
 actionBar:{position:'absolute',right:18,bottom:24,gap:8},actionBarCompact:{left:10,right:10,bottom:10,flexDirection:'row',gap:8},actionButtonCompact:{flex:1,width:'auto'},actionButton:{width:235,height:62,borderRadius:31,alignItems:'center',justifyContent:'center',elevation:6,shadowColor:'#24342E',shadowOpacity:.16,shadowRadius:10,shadowOffset:{width:0,height:4}},registration:{backgroundColor:P.ocean},whatsapp:{backgroundColor:P.moss},actionText:{color:'#FFF',fontSize:17,fontWeight:'800'}
});