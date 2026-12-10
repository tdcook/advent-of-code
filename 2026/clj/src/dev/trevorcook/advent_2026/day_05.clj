(ns dev.trevorcook.advent-2026.day-05
  (:require
   [clojure.string :as s]
   [dev.trevorcook.advent-2026.common :refer [input-string]]))

(defn append [num input]
  (if (= 0 input)
    num
    (+ (* 10 input) num)))
(defn divide [num input] (int (/ input num)))
(defn octal [input] (parse-long (format "%o" input)))
(defn replace-num [old-num new-num input]
  (-> input
      str
      (s/replace (re-pattern (str old-num)) (str new-num))
      parse-long))
(defn backspace [input] (int (/ input 10)))

(defn buttons [input]
  (reduce
   (fn [bs b]
     (let [b-text (s/replace b #"[\[\]]" "")]
       (conj bs
             (cond
               (= b-text "bksp") {:action :backspace :fn backspace}
               (= b-text "oct") {:action :octal :fn octal}
               (re-matches #"^\d+$" b-text) {:action :append
                                             :value (parse-long b-text)
                                             :fn (partial append
                                                          (parse-long b-text))}
               (re-matches #"^\d+->\d+$" b-text)
               (let [[old new] (map parse-long (s/split b-text #"->"))]
                 {:action :replace
                  :old-value old
                  :new-value new
                  :fn (partial replace-num old new)})
               (re-matches #"^\*\d+$" b-text)
               (let [num (parse-long (s/replace b-text #"\*" ""))]
                 {:action :multiply
                  :value num
                  :fn (partial * num)})
               (re-matches #"^/\d+$" b-text)
               (let [num (parse-long (s/replace b-text #"/" ""))]
                 {:action :divide
                  :value num
                  :fn (partial divide num)})))))
   []
   (s/split input #"\s")))

(defn number-for-sequence [buttons]
  (reduce
   (fn [current button]
     (if (nil? (:fn button))
       current
       ((:fn button) current)))
   0
   buttons))

(defn button-has-effect? [b value]
  (if (= value 0)
    (or (= (:action b) :append)
        (and (= (:action b) :replace) (= (:old-value b) 0)))
    (or (not= (:action b) :replace)
        (let [digits (map parse-long (s/split (str value) #""))]
          (some #(= % (:old-value b)) digits)))))

(defn button-sequences [buttons]
  (loop [level 0
         all-sequences [[]]
         last-sequences [[]]]
    (if (= level 3)
      all-sequences
      (let [next-buttons
            (reduce
             (fn [result bs]
               (let [valid-buttons (filterv #(button-has-effect? % (number-for-sequence bs)) buttons)]
                 (apply conj result (mapv #(conj bs %) valid-buttons))))
             []
             last-sequences)]
        (recur (inc level) (into [] (concat all-sequences next-buttons)) next-buttons)))))

(defn button-sequences-part-two [buttons]
  (loop [all-sequences [[]]
         last-sequences [[]]
         seen-nums #{}]
    (let [next-buttons
          (reduce
           (fn [result bs]
             (let [valid-buttons (filterv #(button-has-effect? % (number-for-sequence bs)) buttons)]
               (apply conj result (mapv #(conj bs %) valid-buttons))))
           []
           last-sequences)
          filtered-next-buttons (filterv
                                 (fn [b]
                                   (let [value (number-for-sequence b)]
                                     (and (< value 10000)
                                          (nil? (seen-nums value))))) next-buttons)]
      (if (= 0 (count filtered-next-buttons))
        all-sequences
        (recur (into [] (concat all-sequences filtered-next-buttons))
               filtered-next-buttons
               (apply conj seen-nums (mapv #(number-for-sequence %) filtered-next-buttons)))))))

;; Part 1 (20445)
(->> (input-string 5)
     buttons
     button-sequences
     (mapv number-for-sequence)
     distinct
     (apply +))

;; Part 2
(->> (input-string 5)
     buttons
     button-sequences-part-two
     (mapv number-for-sequence)
     distinct
     (apply +))
