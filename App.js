import React, { useMemo, useState } from "react";
import {
  SafeAreaView, View, Text, TouchableOpacity, ScrollView, TextInput,
  Modal, StatusBar, StyleSheet
} from "react-native";

const C = {
  bg: "#080515", panel: "#15102B", panel2: "#211442", purple: "#A855F7",
  blue: "#4F7CFF", text: "#F7F2FF", muted: "#B9ACD5", line: "#39245D",
  green: "#42D6A4"
};

const initialTasks = [
  { id: 1, title: "Estudar Jornalismo", time: "20:00", category: "Estudos", done: false },
  { id: 2, title: "Responder clientes da Sanisa", time: "21:00", category: "Trabalho", done: false },
  { id: 3, title: "Treino na academia", time: "22:00", category: "Saúde", done: true }
];

function Pill({ children }) {
  return <View style={styles.pill}><Text style={styles.pillText}>{children}</Text></View>;
}
function Header({ title, subtitle }) {
  return <View style={{ marginBottom: 22 }}>
    <Text style={styles.brand}>⌛ CHRONOS</Text>
    <Text style={styles.heading}>{title}</Text>
    {!!subtitle && <Text style={styles.muted}>{subtitle}</Text>}
  </View>;
}
function Action({ label, icon, onPress }) {
  return <TouchableOpacity style={styles.action} onPress={onPress}>
    <Text style={styles.actionIcon}>{icon}</Text><Text style={styles.actionText}>{label}</Text>
  </TouchableOpacity>;
}

export default function App() {
  const [tab, setTab] = useState("Início");
  const [tasks, setTasks] = useState(initialTasks);
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newTime, setNewTime] = useState("");
  const [chat, setChat] = useState("");
  const [messages, setMessages] = useState([
    { from: "Nexus", text: "Oi! Sou o Nexus. Posso ajudar a organizar seu dia. O que está na sua cabeça?" }
  ]);
  const done = tasks.filter(t => t.done).length;
  const pct = tasks.length ? Math.round(done / tasks.length * 100) : 0;

  const addTask = () => {
    if (!newTitle.trim()) return;
    setTasks(old => [...old, { id: Date.now(), title: newTitle.trim(), time: newTime || "Sem horário", category: "Pessoal", done: false }]);
    setNewTitle(""); setNewTime(""); setShowAdd(false); setTab("Tarefas");
  };
  const toggle = id => setTasks(old => old.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const sendMessage = () => {
    if (!chat.trim()) return;
    setMessages(old => [...old, { from: "Você", text: chat.trim() },
      { from: "Nexus", text: "Entendi! Nesta versão inicial, posso registrar suas ideias e ajudar a estruturar sua rotina. A integração com IA real será conectada na próxima etapa." }]);
    setChat("");
  };

  const TaskList = () => <View style={{ gap: 10 }}>
    {tasks.map(t => <TouchableOpacity key={t.id} style={styles.task} onPress={() => toggle(t.id)}>
      <View style={[styles.check, t.done && styles.checked]}>{t.done ? <Text style={{color:"#fff"}}>✓</Text> : null}</View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.taskTitle, t.done && { textDecorationLine: "line-through", color: C.muted }]}>{t.title}</Text>
        <Text style={styles.mutedSmall}>{t.time} · {t.category}</Text>
      </View>
      <Text style={{ color: C.purple, fontSize: 18 }}>›</Text>
    </TouchableOpacity>)}
    {tasks.length === 0 && <Text style={styles.muted}>Nenhuma tarefa ainda. Adicione a primeira.</Text>}
  </View>;

  const renderHome = () => <ScrollView contentContainerStyle={styles.content}>
    <Header title="Boa noite!" subtitle="Vamos fazer seu dia acontecer." />
    <View style={styles.hero}>
      <View style={styles.progressCircle}><Text style={styles.percent}>{pct}%</Text><Text style={styles.mutedSmall}>feito</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>Seu dia em progresso</Text>
        <Text style={styles.muted}>{done} de {tasks.length} tarefas concluídas</Text>
        <View style={styles.track}><View style={[styles.fill, { width: `${pct}%` }]} /></View>
      </View>
    </View>
    <View style={styles.sectionRow}><Text style={styles.section}>Próximas tarefas</Text><TouchableOpacity onPress={() => setTab("Tarefas")}><Text style={styles.link}>Ver todas →</Text></TouchableOpacity></View>
    <TaskList />
    <Text style={[styles.section, { marginTop: 24 }]}>Acesso rápido</Text>
    <View style={styles.actions}>
      <Action icon="✓" label="Tarefas" onPress={() => setTab("Tarefas")} />
      <Action icon="▦" label="Agenda" onPress={() => setTab("Agenda")} />
      <Action icon="✧" label="Nexus IA" onPress={() => setTab("Nexus")} />
      <Action icon="◉" label="Hábitos" onPress={() => setTab("Hábitos")} />
    </View>
    <View style={styles.infoCard}>
      <Text style={styles.cardTitle}>✦ Um passo de cada vez.</Text>
      <Text style={styles.muted}>Consistência vale mais do que perfeição. Organize o próximo passo e comece.</Text>
    </View>
  </ScrollView>;

  const renderTasks = () => <ScrollView contentContainerStyle={styles.content}>
    <Header title="Minhas tarefas" subtitle="Tudo o que você precisa fazer, em um só lugar." />
    <TouchableOpacity style={styles.primary} onPress={() => setShowAdd(true)}><Text style={styles.primaryText}>＋ Adicionar tarefa</Text></TouchableOpacity>
    <View style={{ height: 18 }} /><TaskList />
  </ScrollView>;

  const renderAgenda = () => <ScrollView contentContainerStyle={styles.content}>
    <Header title="Agenda" subtitle="Sua visão do dia, sem complicação." />
    <View style={styles.infoCard}><Text style={styles.cardTitle}>Hoje</Text><Text style={styles.muted}>Seus compromissos e tarefas aparecem organizados por horário.</Text></View>
    <View style={{ height: 16 }} /><TaskList />
    <Text style={styles.mutedSmall}>A sincronização com Google Calendar será adicionada em uma próxima etapa.</Text>
  </ScrollView>;

  const renderHabits = () => <ScrollView contentContainerStyle={styles.content}>
    <Header title="Hábitos" subtitle="Pequenas ações constroem grandes mudanças." />
    {["Beber água", "Ler por 20 minutos", "Movimentar o corpo"].map((h, i) => <View key={h} style={styles.task}>
      <Text style={{ fontSize: 22, marginRight: 12 }}>{["💧", "📖", "🏃"][i]}</Text><Text style={styles.taskTitle}>{h}</Text><Pill>Hoje</Pill>
    </View>)}
    <View style={styles.infoCard}><Text style={styles.cardTitle}>Sequência de hábitos</Text><Text style={styles.bigNumber}>0 dias</Text><Text style={styles.muted}>Marque seus hábitos diariamente para acompanhar sua evolução.</Text></View>
  </ScrollView>;

  const renderNexus = () => <View style={[styles.content, { flex: 1 }]}>
    <Header title="Nexus" subtitle="Seu assistente de organização pessoal." />
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ gap: 12 }}>
      {messages.map((m, i) => <View key={i} style={[styles.message, m.from === "Você" && styles.userMessage]}>
        <Text style={styles.messageFrom}>{m.from}</Text><Text style={styles.messageText}>{m.text}</Text>
      </View>)}
    </ScrollView>
    <View style={styles.chatBar}><TextInput value={chat} onChangeText={setChat} placeholder="Converse com o Nexus..." placeholderTextColor={C.muted} style={styles.chatInput} /><TouchableOpacity onPress={sendMessage} style={styles.send}><Text style={{color:"#fff",fontWeight:"800"}}>↑</Text></TouchableOpacity></View>
  </View>;

  const renderStats = () => <ScrollView contentContainerStyle={styles.content}>
    <Header title="Estatísticas" subtitle="Acompanhe seu progresso." />
    <View style={styles.infoCard}><Text style={styles.cardTitle}>Tarefas concluídas</Text><Text style={styles.bigNumber}>{done}/{tasks.length}</Text><Text style={styles.muted}>{pct}% de conclusão</Text></View>
    <View style={styles.infoCard}><Text style={styles.cardTitle}>Seu ritmo</Text><Text style={styles.muted}>Os gráficos e relatórios serão liberados conforme você usar o Chronos.</Text></View>
  </ScrollView>;

  const screens = { "Início": renderHome, "Tarefas": renderTasks, "Agenda": renderAgenda, "Hábitos": renderHabits, "Nexus": renderNexus, "Estatísticas": renderStats };
  const nav = ["Início", "Tarefas", "Agenda", "Nexus", "Hábitos"];
  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="light-content" backgroundColor={C.bg} />
    {screens[tab]()}
    <View style={styles.nav}>{nav.map((n, i) => <TouchableOpacity key={n} onPress={() => setTab(n)} style={styles.navItem}>
      <Text style={[styles.navIcon, tab === n && { color: C.purple }]}>{["⌂", "✓", "▦", "✧", "◉"][i]}</Text>
      <Text style={[styles.navLabel, tab === n && { color: C.purple }]}>{n}</Text>
    </TouchableOpacity>)}</View>
    <Modal visible={showAdd} transparent animationType="fade" onRequestClose={() => setShowAdd(false)}>
      <View style={styles.modalBg}><View style={styles.modal}>
        <Text style={styles.section}>Nova tarefa</Text>
        <TextInput value={newTitle} onChangeText={setNewTitle} placeholder="O que você precisa fazer?" placeholderTextColor={C.muted} style={styles.field} />
        <TextInput value={newTime} onChangeText={setNewTime} placeholder="Horário (ex.: 18:30)" placeholderTextColor={C.muted} style={styles.field} />
        <TouchableOpacity style={styles.primary} onPress={addTask}><Text style={styles.primaryText}>Salvar tarefa</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setShowAdd(false)} style={{padding:12,alignItems:"center"}}><Text style={styles.muted}>Cancelar</Text></TouchableOpacity>
      </View></View>
    </Modal>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:C.bg}, content:{padding:22,paddingBottom:30},
  brand:{color:C.purple,fontSize:14,fontWeight:"900",letterSpacing:3,marginBottom:22},
  heading:{color:C.text,fontSize:29,fontWeight:"800",marginBottom:6}, muted:{color:C.muted,fontSize:14,lineHeight:21},
  mutedSmall:{color:C.muted,fontSize:12,marginTop:4}, hero:{backgroundColor:C.panel2,borderColor:C.line,borderWidth:1,borderRadius:24,padding:18,flexDirection:"row",alignItems:"center",gap:18,marginBottom:26},
  progressCircle:{width:92,height:92,borderRadius:46,borderWidth:7,borderColor:C.purple,alignItems:"center",justifyContent:"center"},
  percent:{fontSize:24,fontWeight:"900",color:C.text}, cardTitle:{fontSize:17,fontWeight:"800",color:C.text,marginBottom:6},
  track:{height:8,backgroundColor:"#38275A",borderRadius:9,marginTop:14,overflow:"hidden"},fill:{height:8,backgroundColor:C.purple,borderRadius:9},
  sectionRow:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:14},section:{color:C.text,fontSize:19,fontWeight:"800"},link:{color:"#C99BFF",fontWeight:"700"},
  task:{backgroundColor:C.panel,borderColor:C.line,borderWidth:1,borderRadius:17,padding:15,flexDirection:"row",alignItems:"center",gap:12},
  check:{width:25,height:25,borderRadius:13,borderWidth:2,borderColor:"#8873AA",alignItems:"center",justifyContent:"center"},checked:{backgroundColor:C.purple,borderColor:C.purple},
  taskTitle:{color:C.text,fontSize:15,fontWeight:"700"},actions:{flexDirection:"row",flexWrap:"wrap",gap:10,marginTop:14},
  action:{width:"48%",backgroundColor:C.panel,borderColor:C.line,borderWidth:1,borderRadius:18,padding:17,alignItems:"center"},
  actionIcon:{color:C.purple,fontSize:27,fontWeight:"900",marginBottom:7},actionText:{color:C.text,fontWeight:"700"},
  infoCard:{backgroundColor:C.panel,borderColor:C.line,borderWidth:1,borderRadius:20,padding:18,marginTop:18},
  primary:{backgroundColor:C.purple,borderRadius:15,padding:16,alignItems:"center"},primaryText:{color:"#fff",fontWeight:"900",fontSize:15},
  nav:{flexDirection:"row",justifyContent:"space-around",paddingTop:10,paddingBottom:7,borderTopWidth:1,borderTopColor:C.line,backgroundColor:"#0D0920"},
  navItem:{alignItems:"center",gap:3,minWidth:55},navIcon:{fontSize:22,color:C.muted},navLabel:{fontSize:10,color:C.muted,fontWeight:"600"},
  pill:{backgroundColor:"#332050",paddingHorizontal:10,paddingVertical:5,borderRadius:20},pillText:{color:"#D8B8FF",fontSize:11},
  bigNumber:{color:C.purple,fontSize:34,fontWeight:"900",marginVertical:8},
  message:{backgroundColor:C.panel,borderColor:C.line,borderWidth:1,borderRadius:16,padding:14,maxWidth:"90%",alignSelf:"flex-start"},
  userMessage:{alignSelf:"flex-end",backgroundColor:"#30204D"},messageFrom:{color:C.purple,fontWeight:"900",fontSize:11,marginBottom:5},messageText:{color:C.text,lineHeight:20},
  chatBar:{flexDirection:"row",alignItems:"center",gap:8,marginTop:12},chatInput:{flex:1,backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:15,padding:13,color:C.text},
  send:{width:46,height:46,borderRadius:15,backgroundColor:C.purple,alignItems:"center",justifyContent:"center"},
  modalBg:{flex:1,backgroundColor:"#000B",justifyContent:"center",padding:22},modal:{backgroundColor:C.panel,borderColor:C.line,borderWidth:1,borderRadius:22,padding:20},
  field:{backgroundColor:"#0D0920",borderWidth:1,borderColor:C.line,borderRadius:13,padding:14,color:C.text,marginVertical:8}
});