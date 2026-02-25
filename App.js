import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [screen, setScreen] = useState('leads');
  const [leads, setLeads] = useState([
    { id: '1', name: 'John Smith', source: 'Website', status: 'new', value: '$5,000', date: '2 hours ago' },
    { id: '2', name: 'Sarah Johnson', source: 'Referral', status: 'contacted', value: '$12,000', date: '1 day ago' },
    { id: '3', name: 'Mike Davis', source: 'Facebook', status: 'qualified', value: '$8,500', date: '2 days ago' },
    { id: '4', name: 'Emily Brown', source: 'Google', status: 'new', value: '$3,000', date: '3 days ago' },
  ]);
  const [stats] = useState({ total: 156, new: 24, converted: 18, revenue: '$125,000' });

  const getStatusColor = (status) => {
    switch(status) { case 'new': return '#10b981'; case 'contacted': return '#f59e0b'; case 'qualified': return '#8b5cf6'; case 'converted': return '#3b82f6'; default: return '#666'; }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}><Text style={styles.headerTitle}>🎯 Lead Capture</Text><TouchableOpacity style={styles.addBtn}><Ionicons name="add" size={24} color="#fff" /></TouchableOpacity></View>

      {screen === 'leads' && (
        <ScrollView style={styles.content}>
          <View style={styles.statsRow}>
            <View style={styles.statCard}><Text style={styles.statNumber}>{stats.total}</Text><Text style={styles.statLabel}>Total Leads</Text></View>
            <View style={styles.statCard}><Text style={[styles.statNumber, {color:'#10b981'}]}>{stats.new}</Text><Text style={styles.statLabel}>New</Text></View>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statCard}><Text style={[styles.statNumber, {color:'#8b5cf6'}]}>{stats.converted}</Text><Text style={styles.statLabel}>Converted</Text></View>
            <View style={styles.statCard}><Text style={[styles.statNumber, {color:'#f59e0b'}]}>{stats.revenue}</Text><Text style={styles.statLabel}>Revenue</Text></View>
          </View>
          <Text style={styles.sectionTitle}>Recent Leads</Text>
          {leads.map(lead => (
            <TouchableOpacity key={lead.id} style={styles.leadCard}>
              <View style={styles.leadHeader}>
                <View style={styles.avatar}><Text style={styles.avatarText}>{lead.name[0]}</Text></View>
                <View style={styles.leadInfo}><Text style={styles.leadName}>{lead.name}</Text><Text style={styles.leadSource}>{lead.source} • {lead.date}</Text></View>
                <Text style={[styles.leadValue, {color: getStatusColor(lead.status)}]}>{lead.value}</Text>
              </View>
              <View style={styles.leadFooter}>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(lead.status) + '20' }]}><Text style={[styles.statusText, { color: getStatusColor(lead.status) }]}>{lead.status}</Text></View>
                <TouchableOpacity style={styles.actionBtn}><Ionicons name="call" size={18} color="#10b981" /></TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn}><Ionicons name="mail" size={18} color="#3b82f6" /></TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {screen === 'capture' && (
        <View style={styles.capture}>
          <Text style={styles.captureTitle}>Lead Capture Form</Text>
          <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#666" />
          <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#666" keyboardType="email-address" />
          <TextInput style={styles.input} placeholder="Phone" placeholderTextColor="#666" keyboardType="phone-pad" />
          <TextInput style={styles.input} placeholder="Company" placeholderTextColor="#666" />
          <TextInput style={[styles.input, {height: 100}]} placeholder="Notes" placeholderTextColor="#666" multiline />
          <TouchableOpacity style={styles.submitBtn}><Text style={styles.submitText}>Save Lead</Text></TouchableOpacity>
        </View>
      )}

      {screen === 'automation' && (
        <ScrollView style={styles.content}>
          <Text style={styles.sectionTitle}>Auto-Follow Ups</Text>
          <View style={styles.automateCard}><View style={styles.automateRow}><Ionicons name="timer" size={20} color="#10b981" /><Text style={styles.automateText}>Follow up after 1 hour</Text></View></View>
          <View style={styles.automateCard}><View style={styles.automateRow}><Ionicons name="mail" size={20} color="#3b82f6" /><Text style={styles.automateText}>Send intro email</Text></View></View>
          <View style={styles.automateCard}><View style={styles.automateRow}><Ionicons name="calendar" size={20} color="#f59e0b" /><Text style={styles.automateText}>Schedule follow-up call</Text></View></View>
          <TouchableOpacity style={styles.addAutoBtn}><Ionicons name="add" size={20} color="#10b981" /><Text style={styles.addAutoText}>Add Automation</Text></TouchableOpacity>
        </ScrollView>
      )}

      <View style={styles.tabBar}>
        <TouchableOpacity style={[styles.tab, screen === 'leads' && styles.tabActive]} onPress={() => setScreen('leads')}><Ionicons name="people" size={24} color={screen === 'leads' ? '#10b981' : '#666'} /><Text style={[styles.tabText, { color: screen === 'leads' ? '#10b981' : '#666' }]}>Leads</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.tab, screen === 'capture' && styles.tabActive]} onPress={() => setScreen('capture')}><Ionicons name="add-circle" size={24} color={screen === 'capture' ? '#10b981' : '#666'} /><Text style={[styles.tabText, { color: screen === 'capture' ? '#10b981' : '#666' }]}>Capture</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.tab, screen === 'automation' && styles.tabActive]} onPress={() => setScreen('automation')}><Ionicons name="flash" size={24} color={screen === 'automation' ? '#10b981' : '#666'} /><Text style={[styles.tabText, { color: screen === 'automation' ? '#10b981' : '#666' }]}>Automation</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0f' }, header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#1a1a2e' }, headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' }, addBtn: { padding: 8 }, content: { flex: 1, padding: 16 }, statsRow: { flexDirection: 'row', gap: 12, marginBottom: 12 }, statCard: { flex: 1, backgroundColor: '#1a1a2e', padding: 16, borderRadius: 12, alignItems: 'center' }, statNumber: { fontSize: 24, fontWeight: 'bold', color: '#fff' }, statLabel: { color: '#666', fontSize: 12, marginTop: 4 }, sectionTitle: { fontSize: 18, fontWeight: '600', color: '#fff', marginBottom: 12, marginTop: 8 }, leadCard: { backgroundColor: '#1a1a2e', borderRadius: 12, padding: 16, marginBottom: 12 }, leadHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 }, avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#10b981', alignItems: 'center', justifyContent: 'center' }, avatarText: { color: '#fff', fontWeight: 'bold', fontSize: 18 }, leadInfo: { flex: 1, marginLeft: 12 }, leadName: { color: '#fff', fontWeight: '600' }, leadSource: { color: '#666', fontSize: 12 }, leadValue: { fontWeight: 'bold' }, leadFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 }, statusText: { fontSize: 12, fontWeight: '600', textTransform: 'capitalize' }, actionBtn: { padding: 8 }, capture: { flex: 1, padding: 16 }, captureTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 16 }, input: { backgroundColor: '#1a1a2e', borderRadius: 12, padding: 16, color: '#fff', marginBottom: 12 }, submitBtn: { backgroundColor: '#10b981', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 12 }, submitText: { color: '#fff', fontWeight: '600' }, automateCard: { backgroundColor: '#1a1a2e', borderRadius: 12, padding: 16, marginBottom: 12 }, automateRow: { flexDirection: 'row', alignItems: 'center', gap: 12 }, automateText: { color: '#fff', flex: 1 }, addAutoBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#10b98120', padding: 16, borderRadius: 12, gap: 8, marginTop: 8 }, addAutoText: { color: '#10b981', fontWeight: '600' }, tabBar: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#222', paddingBottom: 20, paddingTop: 8 }, tab: { flex: 1, alignItems: 'center' }, tabText: { fontSize: 11, marginTop: 4 },
});
