import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDFA', 
    paddingTop: 60,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#451A03', 
  },
  subtitle: {
    fontSize: 14,
    color: '#78350F',
    marginTop: 4,
  },
  scrollCategories: {
    maxHeight: 50,
    marginBottom: 10,
    paddingLeft: 20,
  },
  categoryBadge: {
    backgroundColor: '#FEF3C7', 
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryText: {
    color: '#92400E',
    fontWeight: '600',
    fontSize: 13,
  },
  interactionBox: {
    backgroundColor: '#DC2626', 
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  interactionText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },
  interactionButton: {
    backgroundColor: '#991B1B', 
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  interactionButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  }
});