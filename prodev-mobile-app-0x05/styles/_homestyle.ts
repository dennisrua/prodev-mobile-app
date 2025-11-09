import { StyleSheet, Dimensions } from "react-native";

const { height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  searchGroup: {
    marginTop: 60,
    paddingHorizontal: 20,
  },
  searchFormGroup: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    borderColor: "#E9E9E9",
    borderWidth: 1,
    padding: 10,
    alignItems: "center",
    justifyContent: "space-between",
  },
  searchControlGroup: {
    flex: 1,
  },
  searchFormText: {
    color: "#7B7B7B",
    fontSize: 16,
  },
  searchControl: {
    marginTop: 4,
    color: "#000",
  },
  searchButton: {
    backgroundColor: "#34967C",
    padding: 10,
    borderRadius: 8,
    marginLeft: 10,
  },
  filterGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    padding: 10,
  },
  filterContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  listingContainer: {
    flex: 1,
    padding: 20,
  },
  paginationContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    marginBottom: 40,
  },
  showMoreButton: {
    borderWidth: 1,
    borderColor: "#34967C",
    padding: 12,
    borderRadius: 10,
  },
  showMoreButtonText: {
    color: "#34967C",
    fontSize: 16,
  },
});

export { styles };
