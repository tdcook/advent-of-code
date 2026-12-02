(ns dev.trevorcook.advent-2025.day-01
  (:require
   [dev.trevorcook.advent-2025.common :refer [input-lines]]))

(defn- distance [instruction]
  (let [direction (if (= (first instruction) \L) \- \+)]
    (parse-long (str direction (subs instruction 1)))))

;; Part One (1026)
(->> (input-lines 1)
     (reduce
      (fn [[num-zeroes point] instruction]
        (let [new-point (mod (+ point (distance instruction)) 100)]
          (if (zero? new-point)
            [(inc num-zeroes) new-point]
            [num-zeroes new-point])))
      [0 50])
     first)

;; Part Two (5923)
(->> (input-lines 1)
     (reduce
      (fn [[num-zeroes point] instruction]
        (let [total-move (+ point (distance instruction))
              negative-move? (and (not= 0 point) (<= total-move 0))
              sum-zero-passes (-> (/ total-move 100) int abs)
              new-num-zeroes (+ num-zeroes
                                (if negative-move?
                                  (inc sum-zero-passes)
                                  sum-zero-passes))
              new-point (mod total-move 100)]
          [new-num-zeroes new-point]))
      [0 50])
     first)
