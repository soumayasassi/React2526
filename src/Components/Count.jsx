import useCountStore from './store';
 
function Count() {
    const { count, increment, decrement, reset } = useCountStore();
    
    return (<>
        <h2>Count: {count}</h2>
        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
        <button onClick={reset}>Reset</button>
    </>);
}

export default Count;