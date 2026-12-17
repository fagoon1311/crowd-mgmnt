import { startSimulation, stopSimulation } from "@/services/simlation.service";
import { useMutation } from "@tanstack/react-query";

export function useStartSimulation(){
    return useMutation({
        mutationFn:startSimulation
    })
}
export function useStopSimulation(){
    return useMutation({
        mutationFn:stopSimulation
    })
}