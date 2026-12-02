(ns dev.trevorcook.advent-2025.day-03
  (:require
   [clojure.string :as s]
   [dev.trevorcook.advent-2025.common :refer [input-lines]]))

(defn max-joltage [line length]
  (parse-long
   (second
    (reduce
     (fn [[remaining acc] n]
       (let [window (subs remaining 0 (inc (- (count remaining) n)))
             digit (apply max-key int window)
             idx (s/index-of remaining (str digit))]
         [(subs remaining (inc idx))
          (str acc digit)]))
     [line ""]
     (range length 0 -1)))))

;; Part One (17524)
(->> (input-lines 3)
     (mapv #(max-joltage % 2))
     (apply +))

;; Part Two (173848577117276)
(->> (input-lines 3)
     (mapv #(max-joltage % 12))
     (apply +))
