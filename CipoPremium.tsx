import { useEffect, useRef, useState } from 'react';
import { Animated, Linking, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

const palette = {
  wine: '#7E2F2A', terracotta: '#A84A35', coral: '#D16A4A',
  moss: '#69764A', sage: '#A8AD82', ocean: '#1D6F74',
  gold: '#C79A4B', cream: '#F7F3E8', paper: '#FCFBF7', ink: '#26312D',
};

const hero = [
  require('./assets/1.jpg'), require('./assets/2.jpg'),
  require('./assets/3.jpg'), require('./assets/4.jpg'),
];
const proposalImages = [require('./assets/7.jpg'), require('./assets/8.jpg'), require('./assets/9.jpg'), require('./assets/10.jpg'), require('./assets/11.jpg'), require('./assets/12.jpg')];

const pillars = [
  ['●', 'Socialização', 'Aprender no convívio em grupo'],
  ['≋', 'Comunicação Assertiva', 'Saber expressar aquilo que se sente'],
  ['◒', 'Resolução de Conflitos', 'Construir soluções e lidar com frustrações'],
  ['♡', 'Empatia', 'Respeitar diferenças e enxergar o outro'],
];

const proposalText = [
  'Grupos pequenos por faixa etária', 'Dinâmicas de situações reais do dia-a-dia',
  'Integração com família e escola', 'Ambiente lúdico e acolhedor',
  'Jogos e atividades cooperativas', 'Dinâmicas de regulação emocional',
];

const methods = [
  ['Avaliação Inicial', 'Entrevista com pais e/ou responsáveis para entender demandas, desafios e realidade da criança'],
  ['Sessões individuais infantis', 'Desenvolvimento de vínculo com as terapeutas e mergulho no comportamento da criança'],
  ['Sessões semanais em grupo', 'Grupos de até 6 crianças com duração de 1h30min'],
  ['Avaliações', 'Feedback periódico aos pais e avaliações trimestrais'],
];

export default function CipoPremium() {
  const { width } = useWindowDimensions();
  const compact = width < 760;
  const [slide, setSlide] = useState(0);
  const [tab, setTab] = useState(0);
  const fade = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setInterval(() => setSlide(v => (v + 1) % hero.length), 5200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fade.setValue(0.35);
    Animated.timing(fade, { toValue: 1, duration: 700, useNativeDriver: false }).start();
  }, [slide]);

  const open = (url: string) => Linking.openURL(url);
  const tabs = ['Psicodrama', 'Terapia do Esquema', 'Neuropsicologia'];
  const tabText = [
    'O Psicodrama aposta na ação. Ao vivenciar situações de forma concreta, a criança compreende melhor suas emoções e experimenta novos modos de se relacionar. O ambiente seguro permite experimentar, errar, revisar e tentar novamente.',
    'A Terapia do Esquema ajuda a identificar padrões emocionais e relacionais que podem dificultar a convivência, promovendo respostas mais saudáveis e relações mais equilibradas.',
    'A Neuropsicologia contribui para compreender atenção, memória, controle executivo e outros processos que influenciam diretamente a forma como a criança participa das relações sociais.',
  ];

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.header, compact && styles.headerCompact]}>
          <Pressable style={styles.brand}>
            <Text style={styles.brandWord}>cipó</Text>
            <View style={styles.brandDivider} />
            <Text style={styles.brandCaption}>{'grupo terapêutico\npara desenvolvimento\nde habilidades sociais'}</Text>
          </Pressable>
          <View style={styles.socialRow}>
            <Pressable style={styles.socialButton} onPress={() => open('http://wa.me/5571993355875')}><Text style={styles.socialText}>◉</Text></Pressable>
            <Pressable style={styles.socialButton} onPress={() => open('https://instagram.com/cipogrupoterapeutico')}><Text style={styles.socialText}>◎</Text></Pressable>
          </View>
        </View>

        <View style={[styles.hero, compact && styles.heroCompact]}>
          <Animated.Image source={hero[slide]} resizeMode="cover" style={[styles.heroImage, { opacity: fade }]} />
          <View style={styles.heroShade} />
          <View style={styles.heroControls}>{hero.map((_, i) => <Pressable key={i} onPress={() => setSlide(i)}><View style={[styles.dot, slide === i && styles.dotActive]} /></Pressable>)}</View>
        </View>

        <View style={[styles.intro, compact && styles.stack]}>
          <Animated.Image source={require('./assets/1.jpg')} resizeMode="cover" style={[styles.introImage, compact && styles.fullWidth]} />
          <View style={[styles.introCopy, compact && styles.fullWidth]}>
            <View style={styles.eyebrow}><View style={styles.eyebrowLine} /><Text style={styles.eyebrowText}>LUDICIDADE E AFETO</Text></View>
            <Text style={styles.displayTitle}>Construindo as habilidades sociais da criança na união do lúdico com o terapêutico</Text>
            <Text style={styles.lead}>No Cipó, preparamos as crianças para interações saudáveis no dia a dia, através de quatro pilares:</Text>
            <View style={styles.pillarGrid}>{pillars.map(([icon, title, text]) => <View key={title} style={styles.pillar}><Text style={styles.pillarIcon}>{icon}</Text><Text style={styles.pillarTitle}>{title}</Text><Text style={styles.pillarText}>{text}</Text></View>)}</View>
          </View>
        </View>

        <View style={styles.proposalSection}>
          <View style={styles.sectionHeader}><Text style={styles.sectionSymbol}>✦</Text><Text style={styles.sectionTitle}>Uma proposta de trabalho para acompanhar de perto a evolução da criança</Text></View>
          <View style={[styles.proposalGrid, compact && styles.proposalGridCompact]}>{proposalText.map((text, i) => <View key={text} style={[styles.proposalCard, compact && styles.proposalCardCompact]}><Animated.Image source={proposalImages[i]} resizeMode="cover" style={styles.proposalImage} /><View style={styles.proposalLabel}><Text style={styles.proposalText}>{text}</Text></View></View>)}</View>
        </View>

        <View style={[styles.audience, compact && styles.stack]}>
          <View style={[styles.audienceCard, styles.audienceGreen]}><Text style={styles.audienceTitle}>Indicado para crianças que...</Text>{['se sentem isoladas ou com dificuldade para se conectar com colegas','demonstram agressividade em situações de frustração','apresentam timidez excessiva que limita interações','expressam dificuldade para compartilhar espaços e atenção','apresentam ansiedade em contextos sociais','demonstram dificuldade para expressar necessidades','expressam baixa tolerância a críticas ou discordâncias'].map(item => <View key={item} style={styles.audienceItem}><View style={styles.itemDot} /><Text style={styles.audienceText}><Text style={styles.highlightLight}>{item}</Text></Text></View>)}</View>
          <View style={[styles.audienceCard, styles.audienceBlue]}><Text style={styles.audienceTitle}>Indicado para pais/cuidadores que...</Text>{['buscam orientação para estimular habilidades sociais em casa','desejam entender melhor os desafios sociais dos filhos','precisam de estratégias para lidar com conflitos entre irmãos ou colegas'].map(item => <View key={item} style={styles.audienceItem}><View style={styles.itemDotBlue} /><Text style={styles.audienceText}>{item}</Text></View>)}</View>
        </View>

        <View style={styles.methodSection}>
          <Text style={styles.methodTitle}>Metodologia</Text>
          <View style={[styles.methodGrid, compact && styles.methodGridCompact]}>{methods.map(([title, text], i) => <View key={title} style={styles.methodCard}><View style={styles.step}><Text style={styles.stepText}>{i + 1}</Text></View><Text style={styles.methodCardTitle}>{title}</Text><Text style={styles.methodText}>{text}</Text></View>)}</View>
          <Text style={styles.referral}>Aceitamos encaminhamentos de psicólogos, pediatras e escolas</Text>
        </View>

        <View style={styles.theorySection}>
          <Text style={styles.theoryTitle}>Referenciais teóricos</Text>
          <View style={[styles.tabs, compact && styles.tabsCompact]}>{tabs.map((name, i) => <Pressable key={name} onPress={() => setTab(i)} style={[styles.tab, tab === i && styles.tabActive]}><Text style={[styles.tabText, tab === i && styles.tabTextActive]}>{name}</Text></Pressable>)}</View>
          <View style={styles.tabBody}><View style={styles.quoteMark}><Text style={styles.quoteText}>“</Text></View><Text style={styles.tabParagraph}>{tabText[tab]}</Text></View>
        </View>

        <View style={styles.teamSection}>
          <Text style={styles.teamTitle}>Quem faz o Cipó</Text>
          <View style={[styles.teamGrid, compact && styles.teamGridCompact]}>{[
            [require('./assets/13.jpg'), 'Bianca Paixão', 'CRP 03-26744', 'Psicóloga formada pela Bahiana de Medicina e Saúde Pública, com estudo de neuropsicologia na HC-FMUSP.'],
            [require('./assets/14.jpg'), 'Laís Paixão', 'CRP 03-14968', 'Psicóloga psicodramatista pela ASBAP e formada pela Escola Bahiana de Medicina e Saúde Pública.'],
          ].map(person => <View key={person[1] as string} style={styles.teamCard}><View style={styles.teamCopy}><Text style={styles.teamName}>{person[1]}</Text><Text style={styles.teamCrp}>{person[2]}</Text><View style={styles.teamLine} /><Text style={styles.teamText}>{person[3]}</Text></View><Animated.Image source={person[0] as any} resizeMode="cover" style={styles.teamImage} /></View>)}</View>
        </View>

        <View style={styles.footer}>
          <View style={styles.footerContent}><Text style={styles.footerBrand}>Cipó Grupo Terapêutico</Text><Text style={styles.footerText}>{'Edifício Empresarial Costa Andrade\nRua Cel. Almerindo Rehem, 126 - Sala 311\nCaminho das Árvores, Salvador - BA, 41820-768'}</Text><Text style={styles.footerText}>{'(71) 99335-5875\ncipogrupoterapeutico@gmail.com'}</Text></View>
          <Text style={styles.footerLogo}>cipó</Text>
        </View>
      </ScrollView>

      <View style={[styles.floating, compact && styles.floatingCompact]}>
        <Pressable style={[styles.floatButton, styles.blueButton]} onPress={() => open('https://docs.google.com/forms/d/e/1FAIpQLSfWBtYHGfC2uEoBBWxnfjnTqzRGt2N_RKj8Msib-_sYrMwMEw/viewform')}><Text style={styles.floatText}>Inscrições</Text></Pressable>
        <Pressable style={[styles.floatButton, styles.greenButton]} onPress={() => open('http://wa.me/5571993355875')}><Text style={styles.floatText}>Fale com a gente!</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page:{flex:1,backgroundColor:palette.paper},scroll:{alignItems:'stretch'},
  header:{height:126,width:'92%',maxWidth:1180,alignSelf:'center',flexDirection:'row',alignItems:'center',justifyContent:'space-between'},headerCompact:{height:100},
  brand:{flexDirection:'row',alignItems:'center'},brandWord:{fontFamily:'Georgia',fontSize:66,fontStyle:'italic',color:palette.terracotta,letterSpacing:-4},brandDivider:{height:52,width:1,backgroundColor:'#DAD8CF',marginHorizontal:16},brandCaption:{fontSize:12,lineHeight:16,color:'#66736D'},socialRow:{flexDirection:'row',gap:10},socialButton:{width:40,height:40,borderRadius:20,borderWidth:1,borderColor:'#BCC7C1',alignItems:'center',justifyContent:'center'},socialText:{color:palette.ocean,fontSize:18},
  hero:{width:'92%',maxWidth:1180,height:390,alignSelf:'center',overflow:'hidden',borderRadius:18,marginBottom:8},heroCompact:{height:240,borderRadius:12},heroImage:{width:'100%',height:'100%'},heroShade:{position:'absolute',left:0,right:0,bottom:0,height:90,backgroundColor:'#20352F55'},heroControls:{position:'absolute',bottom:14,left:0,right:0,flexDirection:'row',justifyContent:'center',gap:7},dot:{width:7,height:7,borderRadius:4,backgroundColor:'#FFFFFFAA'},dotActive:{width:22,backgroundColor:palette.paper},
  intro:{width:'92%',maxWidth:1180,alignSelf:'center',flexDirection:'row',gap:48,paddingVertical:64},stack:{flexDirection:'column'},fullWidth:{width:'100%'},introImage:{width:'41%',height:430,borderRadius:20},introCopy:{flex:1,justifyContent:'center'},eyebrow:{flexDirection:'row',alignItems:'center',marginBottom:12},eyebrowLine:{width:38,height:2,backgroundColor:palette.gold,marginRight:10},eyebrowText:{fontSize:11,fontWeight:'800',letterSpacing:2,color:palette.moss},displayTitle:{fontFamily:'Georgia',fontSize:34,lineHeight:43,color:palette.wine,marginBottom:16},lead:{fontSize:18,lineHeight:27,color:'#4E5A55',marginBottom:18},pillarGrid:{flexDirection:'row',flexWrap:'wrap',marginHorizontal:-8},pillar:{width:'50%',padding:8,alignItems:'center'},pillarIcon:{height:42,fontSize:30,color:palette.coral,textAlign:'center'},pillarTitle:{fontSize:14,fontWeight:'800',color:palette.moss,textAlign:'center'},pillarText:{fontSize:13,lineHeight:18,color:'#657069',textAlign:'center',marginTop:4},
  proposalSection:{backgroundColor:palette.coral,paddingVertical:72,alignItems:'center'},sectionHeader:{alignItems:'center',marginBottom:38},sectionSymbol:{fontSize:44,color:'#F4C76A',marginBottom:8},sectionTitle:{width:'86%',maxWidth:780,fontFamily:'Georgia',fontSize:34,lineHeight:42,color:'#FFF',textAlign:'center'},proposalGrid:{width:'92%',maxWidth:980,flexDirection:'row',flexWrap:'wrap',justifyContent:'center',gap:16},proposalGridCompact:{gap:12},proposalCard:{width:300,height:186,flexDirection:'row',borderRadius:24,overflow:'hidden',backgroundColor:'#B9523D'},proposalCardCompact:{width:'48%',height:170},proposalImage:{width:'50%',height:'100%'},proposalLabel:{width:'50%',padding:16,justifyContent:'center'},proposalText:{fontSize:15,lineHeight:21,color:'#FFF',fontWeight:'800'},
  audience:{width:'92%',maxWidth:1180,alignSelf:'center',flexDirection:'row',gap:22,paddingVertical:64},audienceCard:{flex:1,borderRadius:24,paddingVertical:38,paddingHorizontal:34},audienceGreen:{backgroundColor:'#687B4B'},audienceBlue:{backgroundColor:palette.ocean},audienceTitle:{fontFamily:'Georgia',fontSize:28,lineHeight:36,color:'#FFF',marginBottom:20},audienceItem:{flexDirection:'row',alignItems:'flex-start',borderBottomWidth:1,borderBottomColor:'#FFFFFF28',paddingVertical:12},itemDot:{width:7,height:7,borderRadius:4,backgroundColor:'#E8C16A',marginTop:7,marginRight:10},itemDotBlue:{width:7,height:7,borderRadius:4,backgroundColor:'#A9D6D1',marginTop:7,marginRight:10},audienceText:{flex:1,fontSize:15,lineHeight:22,color:'#FFF'},highlightLight:{color:'#FFF'},
  methodSection:{backgroundColor:palette.cream,alignItems:'center',paddingVertical:68,paddingHorizontal:'4%'},methodTitle:{fontFamily:'Georgia',fontSize:36,color:palette.moss,marginBottom:30},methodGrid:{width:'100%',maxWidth:1100,flexDirection:'row',gap:14},methodGridCompact:{flexWrap:'wrap'},methodCard:{flex:1,minWidth:180,minHeight:250,backgroundColor:'#FFF',borderRadius:22,padding:22,alignItems:'center',borderWidth:1,borderColor:'#E8E1D1'},step:{width:46,height:46,borderRadius:23,backgroundColor:palette.gold,alignItems:'center',justifyContent:'center'},stepText:{color:'#FFF',fontWeight:'800',fontSize:16},methodCardTitle:{fontSize:17,fontWeight:'800',color:palette.wine,textAlign:'center',marginTop:16},methodText:{fontSize:14,lineHeight:21,color:'#667069',textAlign:'center',marginTop:10},referral:{fontFamily:'Georgia',fontSize:18,color:palette.moss,marginTop:34,textAlign:'center'},
  theorySection:{width:'92%',maxWidth:1180,alignSelf:'center',alignItems:'center',paddingVertical:68},theoryTitle:{fontFamily:'Georgia',fontSize:36,color:palette.wine,marginBottom:24},tabs:{flexDirection:'row',justifyContent:'center',borderBottomWidth:1,borderBottomColor:'#DEDAD0',width:'100%'},tabsCompact:{flexWrap:'wrap'},tab:{paddingVertical:12,paddingHorizontal:22,borderBottomWidth:3,borderBottomColor:'transparent'},tabActive:{borderBottomColor:palette.coral},tabText:{fontSize:14,fontWeight:'700',color:'#7A817D'},tabTextActive:{color:palette.wine},tabBody:{maxWidth:820,minHeight:170,marginTop:30,backgroundColor:'#FFF',borderRadius:24,padding:32,borderWidth:1,borderColor:'#E7E3D9',flexDirection:'row'},quoteMark:{width:48},quoteText:{fontFamily:'Georgia',fontSize:76,lineHeight:72,color:palette.gold},tabParagraph:{flex:1,fontSize:16,lineHeight:27,color:'#59645F'},
  teamSection:{backgroundColor:'#EFBF67',alignItems:'center',paddingVertical:68,paddingHorizontal:'4%'},teamTitle:{fontFamily:'Georgia',fontSize:36,color:palette.wine,marginBottom:32},teamGrid:{width:'100%',maxWidth:1050,gap:18},teamGridCompact:{gap:14},teamCard:{width:'100%',height:270,flexDirection:'row',backgroundColor:palette.paper,borderRadius:28,overflow:'hidden',marginBottom:2},teamCopy:{flex:1,padding:34,justifyContent:'center'},teamName:{fontFamily:'Georgia',fontSize:27,color:palette.wine},teamCrp:{fontSize:12,fontWeight:'800',color:palette.coral,marginTop:5},teamLine:{width:44,height:2,backgroundColor:palette.gold,marginVertical:16},teamText:{fontSize:15,lineHeight:23,color:'#5B6661'},teamImage:{width:'36%',height:'100%'},
  footer:{backgroundColor:'#E7EEE9',paddingVertical:44,paddingHorizontal:'8%',flexDirection:'row',justifyContent:'space-between',alignItems:'center'},footerContent:{maxWidth:600},footerBrand:{fontSize:19,fontWeight:'800',color:palette.ink,marginBottom:10},footerText:{fontSize:13,lineHeight:20,color:'#66716C',marginTop:4},footerLogo:{fontFamily:'Georgia',fontSize:64,fontStyle:'italic',color:palette.terracotta},
  floating:{position:'absolute',right:18,bottom:24,gap:9},floatingCompact:{right:10,bottom:12},floatButton:{width:235,height:62,borderRadius:31,alignItems:'center',justifyContent:'center',shadowColor:'#24342E',shadowOpacity:.16,shadowRadius:10,shadowOffset:{width:0,height:4},elevation:5},blueButton:{backgroundColor:palette.ocean},greenButton:{backgroundColor:palette.moss},floatText:{color:'#FFF',fontSize:17,fontWeight:'800'}
});