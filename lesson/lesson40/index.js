function A() {
  useEffect(() => {
    setCount(count + 1);
  }, [count]);
}
