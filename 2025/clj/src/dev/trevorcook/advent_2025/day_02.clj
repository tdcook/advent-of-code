(ns dev.trevorcook.advent-2025.day-02
  (:require
   [clojure.string :as str]
   [dev.trevorcook.advent-2025.common :refer [input-string]]))

(def input (input-string 2))
(def split-input (->> (str/split input #",") (map #(str/split % #"-"))))

(defn- in-range? [n min max]
  (and (>= n (parse-long min)) (<= n (parse-long max))))
(defn- truncated-lower [n] (str/join (repeat (count n) "9")))
(defn- truncated-upper [n] (str "1" (str/join (repeat (count n) "0"))))

;; Part One (31839939622)
(->> split-input
     (filter (fn [[min max]] (or (even? (count min)) (even? (count max)))))
     (map
      (fn [[min max]]
        (if (and (even? (count min)) (even? (count max)))
          [min max]
          (if (odd? (count min))
            [(truncated-upper min) max]
            [min (truncated-lower min)]))))
     (map
      (fn [[min max]]
        (let [split-min (parse-long (subs min 0 (/ (count min) 2)))
              split-max (parse-long (subs max 0 (/ (count max) 2)))
              split-range (range split-min (inc split-max))
              invalid-ids (map #(parse-long (str % %)) split-range)]
          (filter #(in-range? % min max) invalid-ids))))
     flatten
     (reduce +))

;; Part Two (41662374059)
(defn- split-indices [length]
  (->> (/ length 2)
       int
       inc
       (range 1)
       (filter #(= (rem length %) 0))))

(->> split-input
     (reduce
      (fn [acc [min max]]
        (if (= (count min) (count max))
          (conj acc [min max])
          (let [new-min-range [min (truncated-lower min)]
                new-max-range [(truncated-upper min) max]]
            (conj acc new-min-range new-max-range)))) [])
     (map
      (fn [[min max]]
        (let [split-ranges (map
                            (fn [i]
                              (let [range-min (parse-long (subs min 0 i))
                                    range-max (parse-long (subs max 0 i))]
                              (range range-min (inc range-max))))
                            (split-indices (count min)))
              invalid-ids (map
                           (fn [ranges]
                             (map #(-> (/ (count min) (count (str %)))
                                       (repeat (str %))
                                       str/join
                                       parse-long)
                                  ranges))
                           split-ranges)]
          (->> invalid-ids
               (map (fn [ranges] (filter #(in-range? % min max) ranges)))
               flatten
               set
               (into [])))))
     flatten
     (reduce +))
